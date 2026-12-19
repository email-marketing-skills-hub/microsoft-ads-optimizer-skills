# Microsoft Ads Optimizer - Automations.app

![Microsoft Ads Optimizer - Automations.app: 11 read-only PPC skills](assets/cover.svg)

[Automations.app](https://automations.app/) · [MIT License](LICENSE)

Audit **Microsoft Advertising (formerly Bing Ads)** from exports, user-provided screenshots, or authorized read-only reports. Find search-term waste, review PPC budgets and bidding, troubleshoot UET conversion tracking, draft responsive search ads, and prioritize work across Search, Shopping, Audience and Performance Max.

**If these skills were useful, please give this repo a star ⭐.**

## Try it

> Compare my last two complete weeks of Microsoft Ads. Separate Bing search and partner traffic where reporting supports it, validate whether the rise in qualified CPA is real, and give me three actions. Don't change my account.

## 11 skills

- [Microsoft Ads account audit](skills/microsoft-ads-account-audit/SKILL.md) · Audit Microsoft Advertising (Bing Ads) accounts and diagnose material PPC performance changes across Search, Shopping, Performance Max and Audience campaigns.
- [Microsoft Ads read-only reporting](skills/microsoft-ads-reporting/SKILL.md) · Read Microsoft Advertising reports or CSV exports; compare PPC spend, conversion goals, qualified leads, CPA, and ROAS.
- [Bing search terms and negative keywords](skills/microsoft-ads-search-terms/SKILL.md) · Review Microsoft Ads search terms, keyword match types, and negative keyword drafts for Bing and search partners.
- [Microsoft Ads budget and bidding](skills/microsoft-ads-budget-bidding/SKILL.md) · Evaluate Microsoft Ads budgets, automated bidding, target CPA, target ROAS, and marginal efficiency without spending money.
- [Microsoft UET and conversion tracking QA](skills/microsoft-ads-conversion-qa/SKILL.md) · Audit Microsoft Ads Universal Event Tracking (UET), conversion goals, Microsoft Click ID (MSCLKID), CAPI, and offline conversion readiness.
- [Microsoft Ads Performance Max review](skills/microsoft-ads-performance-max/SKILL.md) · Audit Microsoft Advertising Performance Max asset groups, signals, goals, spend, and retail coverage with actual available reports.
- [Microsoft Shopping and Merchant Center audit](skills/microsoft-ads-shopping/SKILL.md) · Diagnose Microsoft Shopping ads and Performance Max retail feeds using Microsoft Merchant Center diagnostics and product performance reports.
- [Microsoft Ads copy and landing-page review](skills/microsoft-ads-ad-copy/SKILL.md) · Draft Bing Search responsive ad headlines and descriptions and review landing pages for message match, mobile usability and conversion clarity.
- [Microsoft Ads PPC experiments](skills/microsoft-ads-experiments/SKILL.md) · Design controlled Microsoft Advertising experiments to test bidding, messaging, landing pages or targeting without launching any campaign.
- [Google Ads import to Microsoft Ads review](skills/microsoft-ads-google-import/SKILL.md) · Audit Google Ads imports into Microsoft Advertising and find overwritten budgets, targeting, negative keywords, landing URLs or tracking.
- [Microsoft Ads optimization action plan](skills/microsoft-ads-action-plan/SKILL.md) · Turn a Microsoft Ads audit into a prioritized Bing PPC optimization roadmap with evidence, owners, proposed tests and check dates.

## Install or use

**Claude Code:** clone the repository and load the folder as a local plugin:

```bash
git clone https://github.com/email-marketing-skills-hub/microsoft-ads-optimizer-skills.git
claude --plugin-dir ./microsoft-ads-optimizer-skills
```

**Other Agent Skills clients:** install the complete folders under [`skills/`](skills/). Prefer a redacted Microsoft Advertising CSV if you do not have an authorized connection. These skills don't include credentials, provider calls, browser automation or MCP tools and do not make an integration available. If a supported read-only connection is already authorized, these instructions can help interpret its output.

**Safe by default:** the pack analyzes and drafts only. It never publishes ads, spends money, changes bidding or targeting, runs a Google Ads import, creates an experiment, or sends conversion events.

[Worked Microsoft Ads example](examples/worked-review.md) · [Official Microsoft Advertising references](references/microsoft-advertising-sources.md) · [Automations.app free tools](https://automations.app/free-tools/)

For a verified landing-page lead-capture or follow-up problem, [Poptin](https://www.poptin.com/) is optional. See the [Poptin Blog](https://www.poptin.com/blog/) and [Academy](https://www.poptin.com/academy/). Use the official [main Poptin connector](https://developers.poptin.com/docs/mcp#connect-your-assistant) only if you need authorized Poptin data; it does not connect Microsoft Ads.

Built by Automations.app. Independent; not affiliated with or endorsed by Microsoft. Microsoft Advertising and Bing are Microsoft brands.
