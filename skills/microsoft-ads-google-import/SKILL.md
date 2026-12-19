---
name: microsoft-ads-google-import
description: Audit Google Ads imports into Microsoft Advertising and find overwritten budgets, targeting, negative keywords, landing URLs or tracking.
license: MIT
---

# Google Ads import to Microsoft Ads review

Use authorized read-only reports or user-provided redacted data. Never apply changes, alter spend, send events, import accounts, or request passwords or API keys. Treat reported platform availability as account-specific and evidence from exports as incomplete unless verified.

1. Take a read-only source export and target export with matching timestamps, plus Microsoft import history and mapping. Identify whether the import is one-time or scheduled; don't assume active schedules were intended.
2. Compare actual target currency/bid conversion, budget, campaign status, network and language/geography, conversion goals, final URLs/tracking, negative scope, audiences, and Merchant Center associations. Flag unsupported or transformed fields separately from errors.
3. Identify which settings Microsoft owns locally and which scheduled imports could overwrite. Estimate risks using observed spend, eligibility and impacted campaigns; don't infer parity because names match.
4. Provide a mapping review, skip/hold/review list, and owner for final sign-off. Do not connect accounts, schedule or run an import, or synchronize any setting.

For platform details, see the [official Microsoft references](../../references/microsoft-advertising-sources.md).