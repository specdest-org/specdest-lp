# SEO measurement baseline and decision rules

Baseline first checked: 2026-11-13; latest comparison: 2026-11-23. Scope: `https://specdest.com`; Japanese B2B AI consulting and business system development. No production changes are authorized by this plan. Historical missing-evidence lists below reflect their dated checkpoints; see the latest findings at the end.

**Automation decision (2026-11-13; activation update 2026-11-15):** Use the minimal Google Apps Script collector documented in [`seo-reporting-automation.md`](seo-reporting-automation.md). Setup completed with the first report verified and trigger installation logged; the first unattended scheduled run was not independently verified at that checkpoint. Daily collection is separate from 28-day SEO decisions.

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

## Direct GSC and GA4 comparison — 2026-11-23

**Source:** Authenticated Search Console Search Analytics API (property `sc-domain:specdest.com`, Web, dimensions `DATE`, `PAGE`, `QUERY,PAGE`); GA4 Data API (property `535665181`, landing page/source and event/source). The [November 23 GSC spreadsheet](https://docs.google.com/spreadsheets/d/1LgKNMts61rzV98QS3W88bkxgq4q_eyZ3o8qTT-AJ4UE/edit) is a 7-day export, not the source of the 28-day figures. Both API periods are complete, worldwide, all devices.

| Period (inclusive) | GSC clicks | Impressions | CTR | Impression-weighted avg. position | GA4 Google organic sessions |
| --- | ---: | ---: | ---: | ---: | ---: |
| 2026-09-27 to 2026-10-24 | 17 | 99 | 17.17% | 19.98 | 26 |
| 2026-10-25 to 2026-11-21 | 17 | 89 | 19.10% | 29.84 | 18 |

GSC clicks are flat, impressions decreased 10.1%, GA4 Google organic sessions decreased 30.8%. Different measurement systems and small samples preclude causal conclusions about November's changes.

| Commercial URL | Previous clicks / impressions / position | Latest clicks / impressions / position | Latest GA4 Google organic landing sessions |
| --- | --- | --- | ---: |
| `/services/ai-automation-development` | 0 / 18 / 37.67 | 1 / 29 / 68.41 | 1 (0 engaged) |
| `/services/business-system-development` | 0 / 1 / 7.00 | 0 / 7 / 41.86 | 1 (1 engaged) |

**Latest verified query × page matches** (query rows can omit anonymized data and need not sum to page totals):

| Query | Matching service URL suffix | Impressions | Avg. position |
| --- | --- | ---: | ---: |
| `ai開発 依頼 業務改善 効率化` | `ai-automation-development` | 6 | 16.50 |
| `ai 業務自動化` | `ai-automation-development` | 9 | 87.22 |
| `ai 導入 支援 業務自動化` | `ai-automation-development` | 1 | 45.00 |
| `業務システム 受託開発 事例` | `business-system-development` | 3 | 46.00 |
| `システム 受託開発` | `business-system-development` | 1 | 20.00 |
| `業務システム 開発` | `business-system-development` | 1 | 54.00 |

**Conversion and AI-referral signals:** GA4 recorded `contact_submit` events attributed to `google / organic` rising from 0 to **5** across the periods. Site code fires that event only after Web3Forms returns success, but events are **not verified qualified inquiries**. Reconcile with the inbox, spam and known tests before claiming conversions. GA4 also recorded **2 sessions** attributed to `chatgpt.com / ai-assistant` in the latest period; this is traffic attribution, not proof of inclusion in AI answers.

**On-page evaluation and decision:** Both service pages already have relevant Japanese metadata/H1, supporting insight links, related case-study links and contact CTAs. `npm run seo:audit` checked **50 pages, zero issues** on November 23. Do not rewrite public copy from these tiny samples. First validate the 5 submission events and identify which of the five historically `Discovered – currently not indexed` URLs matter; then review targeted commercial queries and verified case evidence after the next complete 28-day window.

## Generative-AI Search Console scope check — 2026-12-15 (MEAS-01 follow-up)

Claimed workstream (Muse, branch `docs/specdest-genai-gsc-check-20261215`, worktree `/workplace/worktrees/specdest-lp-genai-gsc-check-20261215`): measurement tooling only. No public copy, deployment, GA4 account change, indexing request, or external publication.

- Google's Dec 9, 2026 Search Central announcement added an optional `scope: "generativeAi"` field to the Search Analytics API request body: clicks, impressions and CTR from AI Overviews / AI Mode (and Discover generative features) by page, country, device or date, history from 2026-05-18, no query breakdown and no average position. Empty rows mean no generative-AI impressions, not an error. This is the Google-side counterpart to the Jan 5 ChatGPT/Gemini panel; report it alongside, never merged into, Japan + Organic Search numbers. Qualified inbox inquiries remain the primary outcome.
- Reachability through the authorized gateway, tested 2026-12-15: the discovered `gog_insights__searchconsole_searchanalytics_query` schema has no `scope` flag. Its `request` flag (SearchAnalyticsQueryRequest JSON) was tried three ways for `sc-domain:specdest.com`, 2026-11-11 to 12-08 final Web data — inline JSON with `scope: "generativeAi"`, the same JSON without `scope`, and an uppercase-enum variant with `scope`. All three failed with the same opaque `Google CLI failed (exit 1)`, while the equivalent flag-form query (no scope) succeeded. So the failure is in the request-JSON path as exposed, not evidence about generative-AI impressions; do not record zero AI impressions from this.
- Next step, owner/tooling decision, not a workaround to invent: either gog gains a `scope` flag / working request pass-through, or the Dec 21 checkpoint reads the generative-AI report in the Search Console UI manually. Until one of those exists, keep the Jan 5 matched panel as the AI-visibility measure and do not re-run these three request variants.
- Also noted 2026-12-15: the Dec 14 closeout on `docs/specdest-seo-closeout-20261214` (`1db9826`) records the owner's decision to defer external platforms (Qiita/Zenn/directories) until an approved plan exists, superseding EXT-01–EXT-03/EXT-06/EXT-07 submission steps in older reports. EXT-04/EXT-08 still wait on a cleared, dated case acceptance record. No GSC/GA4 window was re-pulled for reporting in this check; Dec 21 remains the next measurement action.
