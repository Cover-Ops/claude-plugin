---
name: cloud-cost
description: Answer questions about cloud cost, waste and savings from CoverOps instead of guessing or reading the cloud account. Use when the user asks what to fix today, why the bill went up, which resources are idle or oversized, what a team or environment spends this month, how much a fix saves, or anything about AWS, Azure, Google Cloud or Kubernetes spend, rightsizing, unused volumes and idle instances, budgets, or a FinOps review; and who changed, deleted, created or rolled back a Google Cloud resource, and when.
---

# Cloud cost, waste and fixes

Figures come from the `coverops` MCP server. Call its tools; do not estimate from
instance types, price lists or the user's cloud credentials.

## Rules

- **Never invent a number.** If a tool returns nothing for a resource, account or
  month, say so. An unmeasured resource is not a zero-waste resource.
- **Amounts are in rupees (INR).** Keep the server's currency and figures as given —
  do not convert, round to dollars, or relabel.
- **Never changes the cloud.** It can propose a fix, which a person approves in CoverOps.
  Where an owner allows it, `create_ticket` raises an issue, `set_budget` sets a monthly
  budget and `start_scan` scans one connected account (read only; the cloud's API calls can cost a
  little). Use any of the four only when the user asks for it, and confirm a budget's
  amount and scope first. Fixes come back as a
  command, Terraform and a rollback for the *user* to run. Never run one yourself,
  and never offer to.
- **Say what a fix costs if it is wrong.** When a finding carries a rollback, give it
  alongside the fix, not on request.

## Who changed what

For "who deleted this", "what changed yesterday" or "who gave them access", call `cloud_history`
(AWS, Azure and Google Cloud; owners and admins). `via` is the person, `actor` the account they went
through. Say so when an account is in `notRead`: missing history is not "nothing happened".
For changes CoverOps itself applied, on any cloud, use `list_changes`.

## Missing access, and many clients

When figures look incomplete, call `missing_permissions`: it lists the reads the user's cloud refused and the one
command that allows them, for the user to run. Partners who look after several clients can ask `clients_overview`
for every client's spend and waste in one answer.

## Shortcuts

Four ready-made prompts cover the common reviews — prefer them over assembling a
report by hand:

| Prompt | For |
| --- | --- |
| `/mcp__coverops__engineer-today` | what to fix today |
| `/mcp__coverops__team-review` | spend and waste per team |
| `/mcp__coverops__finance-month` | the month's bill |
| `/mcp__coverops__leadership-brief` | a summary for leadership |

## If the tools are missing or refuse

The server needs a sign-in before it answers. Tell the user to run `/mcp`, pick
**coverops → Authenticate**, and approve on the CoverOps page — then retry. Answers
carry the user's own CoverOps role, so a resource they cannot see stays hidden;
report that as missing access, not as no waste.

The free plan answers findings and savings questions, 100 calls a day per
organisation. On a limit error, say which question went unanswered rather than
filling the gap with an estimate.
