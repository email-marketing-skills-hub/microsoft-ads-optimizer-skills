---
name: microsoft-ads-reporting
description: Read Microsoft Advertising reports or CSV exports; compare PPC spend, conversion goals, qualified leads, CPA, and ROAS.
license: MIT
---

# Microsoft Ads read-only reporting

Use authorized read-only reports or user-provided redacted data. Never apply changes, alter spend, send events, import accounts, or request passwords or API keys. Treat reported platform availability as account-specific and evidence from exports as incomplete unless verified.

1. Use the user-selected Microsoft Advertising account or a scoped export. Confirm account ID, currency, time zone, period, aggregation, goal definitions, and whether only complete data is included. If there is no authorized connection, work from CSV; do not request tokens.
2. Prefer Campaign Performance for totals, Search Query Performance for search terms, and supported network/device or publisher breakdowns only as separate reports. Check report headers, totals and selected columns; deduplicate by report grain and IDs.
3. Keep Conversions, AllConversions and qualified or externally attributed variants distinct. Never add them together. Compute weighted CTR (clicks/impressions), CPC (spend/clicks), CPA (spend/conversions) and ROAS (selected conversion revenue/spend); show missing when denominators are zero or data is unavailable.
4. Return scope, data completeness, metric definitions, reconciled totals, drivers, and a link or name for every factual source. Hide identifiers unless needed; do not paste report rows containing personal data.

For platform details, see the [official Microsoft references](../../references/microsoft-advertising-sources.md).