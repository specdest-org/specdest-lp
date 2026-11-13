# SEO measurement baseline and decision rules

Baseline checked: 2026-11-13. Scope: `https://specdest.com`; Japanese B2B AI consulting and business system development. No production changes are authorized by this plan.

**Automation decision (2026-11-13):** Use the minimal Google Apps Script collector documented in [`seo-reporting-automation.md`](seo-reporting-automation.md). Its source is prepared but **no live trigger or successful production run is verified**. Daily raw data collection is separate from 28-day SEO decisions.

## First comparable 28-day baseline

Source exports: [2026-11-06 (last 3 months)](https://docs.google.com/spreadsheets/d/1btFi7TFuFfec5qhYcXe3h9OoH_b60SbIkBT0q1vCugc/edit) and [2026-11-13 (last 7 days)](https://docs.google.com/spreadsheets/d/1x8pYEWmrFkaNzXGgK2EHHnphlmDVSEDa-Evv9dYIEh8/edit). Full 28-day windows assembled from their daily `Chart` tabs; no dates overlap. See `seo-performance-baseline.csv` for repeatable period-level records. All metrics refer to Web search, across countries and devices.

| Window (inclusive) | Clicks | Impressions | CTR | Impression-weighted average position |
| --- | ---: | ---: | ---: | ---: |
| 2026-09-16 to 2026-10-13 | 13 | 97 | 13.40% | 26.51 |
| 2026-10-14 to 2026-11-10 | 17 | 87 | 19.54% | 25.51 |

The second window shows +4 clicks (+30.8%), -10 impressions (-10.3%), +6.14 percentage points CTR, and ~1 position better. At these volumes, do **not** infer a durable ranking gain or causal effect from site changes. These are descriptive baselines, not controlled experiments.

## Currently available

- **GSC exports:** Web search daily clicks/impressions/CTR/average position, query, landing page, country, device. The 2026-11-13 export covers November 4–10 (6 clicks, 26 impressions, CTR 23.08%). The November 6 export's last seven complete dates are October 28–November 3 (0 clicks, 15 impressions). These are tiny samples and do not establish causation.
- **GA4 frontend instrumentation:** `src/analytics.ts` sends `page_view`, `contact_view`, `contact_submit`, `email_click`, `phone_click`, `cta_click`, `case_view`, `insight_view`, and `ai_referral` to measurement ID `G-CH9NXJH2NW`. This confirms code paths, **not** GA4 receipt or accurate conversion reporting.
- **SEO change log/source:** Git history plus `docs/seo-status-and-todo.md`. Preserve deployment dates separately when evaluating any experiment.

## Minimum missing evidence (prioritized)

1. **GA4 attribution/quality:** Realtime event receipt and key-event designation verified 2026-11-13; verify organic-source attribution and exclude testing from qualified-lead reporting. Confirm successful Web3Forms response precedes event (source audit passed). Treat `email_click`, `phone_click` and `contact_view` as micro-conversions.
2. **Qualified inquiries:** Once per month manually record count of genuine inquiries, lead source when known, relevant service, and qualified/unqualified decision. Do not put names, emails, inquiry text, or other personal data into SEO reports.
3. **GSC page × query:** Obtain a query-plus-landing-page export/API report (prefer Japanese market, web). The current separate Queries and Pages tabs cannot reliably attribute a query to a particular page.
4. **Index coverage:** Obtain Search Console page indexing counts and sampled inspection results for the two core service pages, priority Insights pages, and case studies. Search performance data is not an indexing report.
5. **GA4 organic acquisition:** By landing page, record organic sessions, engaged sessions, and successful contact submissions/key events; compare with GSC but do not equate clicks to sessions.

## Cadence and decisions

- **Weekly (15 minutes):** Save daily GSC observations, check tracking/technical anomalies, note deployments and unusual events. Do not rewrite commercial pages based on 7-day volatility.
- **Every 28 days:** Compare adjacent, non-overlapping 28-day periods with complete dates. Segment by branded/non-branded, commercial/informational, country, and landing page. Review search exposure, position distributions, and valid contact outcomes; interpret low volumes cautiously.
- **Every 90 days:** Evaluate qualified organic inquiries and whether AI consulting/business-system opportunities justify more content or authority work.
- **Action triggers:** index missing → investigate indexing; meaningful, repeated queries at positions 5–20 with weak CTR → review snippet/intent; relevant queries at positions 20–50 → review page depth/links; traffic without qualified inquiries → review conversion proposition. Avoid automatic edits based on small thresholds.

## Evidence verification — 2026-11-13

- **GA4:** Owner demonstrated `contact_submit` in Realtime (one event) and confirmed it appears under Key events. Event receipt/configuration verified; no organic-source attribution or qualified inquiry demonstrated. The single test must not be counted as a sales lead.
- **Available GSC:** Drive search found only the November 6 and November 13 performance exports; both contain separate Queries and Pages tabs, but neither includes combined query × page rows or indexing reports.
- **Technical crawl readiness:** `npm run seo:audit` passed on 50 pages with zero issues; live robots.txt and sitemap.xml returned HTTP 200; sitemap contains 50 URLs including both priority services. Those services and the pre-development article returned HTTP 200 with canonical tags. **This does not prove Google indexed any given URL.**
- **Not yet available:** query × page rankings, Google indexing coverage and reasons, GA4 organic sessions by landing page, organic key events, qualified lead counts.

### Next exports needed

1. **Page-specific queries:** In Search Console → Performance → Search results, choose Web, Japan, last complete 28 days; apply an exact Page filter for `/services/ai-automation-development`, export Queries. Repeat for `/services/business-system-development`. Record date range and filters. These are page-associated queries, not a global query-by-page table.
2. **Index coverage:** Search Console → Indexing → Pages → Export, including indexed/not-indexed totals and exclusion reasons. URL Inspection of the two service URLs gives supplemental per-page evidence.
3. **Organic leads:** In GA4, collect Google organic landing-page sessions and `contact_submit` key events for the same full 28 days, excluding known test submissions when evaluating sales leads.

## Status as of baseline

Two comparable GSC 28-day periods recorded; GA4 `contact_submit` received and designated a key event (user screenshot confirmation), with source attribution/qualified lead count still unverified; query × page, index-coverage, organic conversion and qualified-lead reports not yet available. No additional analytics vendor is required. Do not infer GA4 access from the Google Drive connection.

## GSC follow-up exports — 2026-11-13

- [Page indexing coverage](https://docs.google.com/spreadsheets/d/1jiyN94FQrQYeGaEgVod4f518ozTnx_2UOFjgWR7Bteg/edit): latest chart date 2026-11-09 shows **47 indexed, 11 not indexed** out of 58 known URLs. Reasons: **6 Page with redirect** (normally expected if intentional), **5 Discovered – currently not indexed** (needs URLs/inspection). The export lists reason counts, not the affected URLs. The 50 URLs in our live sitemap are not directly comparable to all 58 Google-known URLs.
- [Page-filtered AI service performance](https://docs.google.com/spreadsheets/d/1bE0eSJYfd79td3N14mNG9m13087EEALK9FE-WAiMPkg/edit): last 3 months, Web, filtered exact `/services/ai-automation-development`; **82 impressions, 1 click, CTR 1.22%, average position 62.22** (page total). High-volume relevant query: `ai 導入 支援 業務自動化` (43 impressions, 62.6 position); promising long-tail query: `ai開発 依頼 業務改善 効率化` (7 impressions, 16.86 position). No page edit justified by this sample alone. Query rows need not sum to page totals due to anonymization/privacy and dimension/report differences.
- **Next evidence:** list of five not-indexed URLs (inspect for important commercial content); exact page-filtered **28-day** export for AI service and business-system service; Google organic sessions and qualified `contact_submit` events in GA4. Do not treat indexed URL count as proof that every URL in the sitemap is indexed.
