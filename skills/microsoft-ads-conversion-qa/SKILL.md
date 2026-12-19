---
name: microsoft-ads-conversion-qa
description: Audit Microsoft Ads Universal Event Tracking (UET), conversion goals, Microsoft Click ID (MSCLKID), CAPI, and offline conversion readiness.
license: MIT
---

# Microsoft UET and conversion tracking QA

Use authorized read-only reports or user-provided redacted data. Never apply changes, alter spend, send events, import accounts, or request passwords or API keys. Treat reported platform availability as account-specific and evidence from exports as incomplete unless verified.

1. Document the intended primary goal and business definition. Check the expected UET tag, goal type, firing path, counting, revenue/currency, attribution and conversion window, goal inclusion in bidding, and recorded status. Avoid exposing tag details unless needed.
2. For web goals, request a sanitized Tag Helper or browser trace / sample event from a safe test journey. Distinguish a tag firing from a goal matching and a conversion being attributed. Verify consent behavior, redirects, and that the successful outcome fires once.
3. For CRM/offline setup, verify MSCLKID capture and survival through redirects and forms, time-zone-aware conversion timestamps, deduplication strategy, and consent. For browser plus server CAPI, verify Microsoft’s current event-ID deduplication guidance and do not assume events deduplicate.
4. Reconcile reporting delay and bidding goals against CRM totals using aggregates. Return pass/fail/unknown, evidence and minimum reproducible next check. Do not change tags or goals, collect identifiers from real customers, or send any event.

For platform details, see the [official Microsoft references](../../references/microsoft-advertising-sources.md).