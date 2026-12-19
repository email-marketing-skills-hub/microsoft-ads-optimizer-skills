---
name: microsoft-ads-experiments
description: Design controlled Microsoft Advertising experiments to test bidding, messaging, landing pages or targeting without launching any campaign.
license: MIT
---

# Microsoft Ads PPC experiments

Use authorized read-only reports or user-provided redacted data. Never apply changes, alter spend, send events, import accounts, or request passwords or API keys. Treat reported platform availability as account-specific and evidence from exports as incomplete unless verified.

1. Write one falsifiable hypothesis, primary KPI, guardrails (e.g. qualified leads or margin), unit of analysis, minimum effect worth acting on, budget envelope, and conversion delay.
2. Check whether the specific campaign type, setting, and market support native Experiments. If not, propose an appropriate holdout or phased comparison and label its bias and limitations. Verify treatment/campaign overlap and import schedules that may overwrite it.
3. Set planned duration and decision rules before reading results. Avoid repeatedly peeking or treating a noisy conversion-rate change as proof. Separate mature and immature conversions; include a stop rule and rollback owner.
4. Return a runnable brief for human review and validation, not an experiment created in the account.

For platform details, see the [official Microsoft references](../../references/microsoft-advertising-sources.md).