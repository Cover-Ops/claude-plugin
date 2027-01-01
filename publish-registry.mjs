// Publishes server.json to the official MCP registry. The domain is proved with the key whose public half is at
// https://coverops.dev/.well-known/mcp-registry-auth:  node publish-registry.mjs <private-key.pem>
import { createPrivateKey, sign } from "node:crypto";
import { readFileSync } from "node:fs";

const REGISTRY = "https://registry.modelcontextprotocol.io", domain = "coverops.dev";
const server = JSON.parse(readFileSync(new URL("./server.json", import.meta.url), "utf8"));
const post = async (path, body, token) => {
  const r = await fetch(`${REGISTRY}${path}`, { method: "POST", headers: { "content-type": "application/json", ...(token && { authorization: `Bearer ${token}` }) }, body: JSON.stringify(body) });
  const text = await r.text();
  if (!r.ok) throw new Error(`${path} ${r.status}: ${text}`);
  return JSON.parse(text);
};
const check = await post("/v0.1/validate", server);
if (check.valid === false) throw new Error(JSON.stringify(check, null, 2));
const timestamp = new Date().toISOString().replace(/\.\d+Z$/, "Z");
const message = `mcp-registry-domain-v2\n${REGISTRY}\nhttp\n${domain}\n${timestamp}`;
const signed_timestamp = `v2:${sign(null, Buffer.from(message), createPrivateKey(readFileSync(process.argv[2]))).toString("hex")}`;
const { registry_token } = await post("/v0.1/auth/http", { domain, timestamp, signed_timestamp });
const done = await post("/v0.1/publish", server, registry_token);
console.log("Published", done.server?.name ?? done.name, done.server?.version ?? done.version);
