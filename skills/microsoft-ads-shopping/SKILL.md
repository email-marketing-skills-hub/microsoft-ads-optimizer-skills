---
name: microsoft-ads-shopping
description: Diagnose Microsoft Shopping ads and Performance Max retail feeds using Microsoft Merchant Center diagnostics and product performance reports.
license: MIT
---

# Microsoft Shopping and Merchant Center audit

Use authorized read-only reports or user-provided redacted data. Never apply changes, alter spend, send events, import accounts, or request passwords or API keys. Treat reported platform availability as account-specific and evidence from exports as incomplete unless verified.

1. Scope the store ID, feed market / language / currency, destination and campaign. Review disapproved and pending items, then join product data by stable offer ID and applicable market to performance exports; avoid double counting repeated product variants or dates.
2. Verify feed versus landing page price/availability, product title and identifiers, image quality, shipping expectations and overrides. Prioritize by eligible products and spend or revenue exposure, not item count alone.
3. Distinguish feed eligibility from ad delivery and catalog diagnostics from measured ROAS. Inspect product group exclusions, unsupported gaps and the availability of retail Performance Max insights.
4. Return the affected area, supporting evidence, corrective task, owner, and post-fix check. Do not edit feeds or stores, issue bulk uploads, or alter campaign settings.

For platform details, see the [official Microsoft references](../../references/microsoft-advertising-sources.md).