# Specdest search sprint review (2026-12-05 JST)

## 1. What we can measure today

- **Live site:** the Dec 4 releases published the first four resources and eleven additional guides; the live sitemap has 65 URLs. The later FAQ, case, measurement, accessibility and image edits are not live. Latest locally combined candidate: AI EO `4521b3b` + SEO `f03e5c1`, tree `2da012cad080815a90fab79daf81bf5740e62c3f`. A clean build passed 65 routes, 37 linked assets, 25 article publisher/date checks, 5 audit fixtures, 14 referral tests, 6 redirects and 2 real 404s. No merge, push, or deploy.
- **Measured implementation, not ranking:** on a cold 390px/DPR 2 Chromium run the AI service photo delivered 538,520 bytes live and 116,790 in the candidate (78% less); the four measured Cases photos delivered 399,043 versus 310,132 bytes (22% less). Mobile contrast failed on the live AI and Business Systems pages and on Contact; the relevant contrast audit passed on the local corrected build. All four live service CTAs reached the contact form and queued expected browser events without submission or analytics upload.
- **Google Web baseline (final data):** Oct 7–Nov 3: 14 clicks / 89 impressions. Nov 4–Dec 1: 16 clicks / 100 impressions. Both windows predate the hub publication, so the difference is not a result of this sprint. Both matched-window reads through Base now failed with CLI exit 2; the Drive export fallback returned `missing --account`. No new property analytics could be obtained through the GA4 connector either. Missing is not zero.
- **AI answers baseline:** Dec 4 supplier-seeking 0/6 mentions and 0/6 citations; problem-led 0/8 and 0/8, counted separately. Four method-matched problem-led runs are the comparison subset for Jan 5. These were small samples, not site-wide visibility estimates.
- **AI traffic baseline:** Nov 4–Dec 1 GA4 reported 2 ChatGPT sessions and 0 key events. Keep old session-source numbers separate from the five-source event in the pending batch. Test-event queuing is verified locally; GA4 production receipt is not.

## 2. Revised plan

1. **Measure the current release; don't add pages to fill hourly runs.** Restore authorized read access to Search Console and GA4 or the existing Drive export. Save date ranges, country/device filters (Japan as the primary commercial segment), exact URL and query intent. No new paid tool.
2. **Ship one explicitly approved batch.** The candidate has passed the core release checks. Confirm the live rollback target, capture the exact JST deployment time/commit and verify public routes, important assets, redirects, the inquiry path and GA4 receipt by approved test means. No fake inquiries in production.
3. **Use separate scorecards:** Google Web query×page impressions, clicks and CTR for Japanese commercial and problem-led terms; fixed Japanese AI prompt brand mentions and official-domain citations, reported separately; identifiable AI-referred sessions and qualified inquiries as distinct business metrics. Use comparable 28-day Web/GA windows after data is finalized. The Jan 5 scheduled prompt panel checks direction, not causality; repeat any positive result and note unavailable engines.
4. **Next content priority: real evidence, not volume.** Obtain permission for one anonymized project artifact or one clearly defined before/after metric for the LINE or chatbot case. Do not claim a client outcome, deployment state or RAG capability without evidence. Keep the guides on `/insights`; do not split into a new blog or buy a tracker just to increase activity.
5. **Decision rule:** if a real technical issue is found, fix it; if qualified pages gain impressions without clicks, investigate snippets and intent; if relevant traffic arrives without qualified inquiries, investigate the service-to-contact path. If samples remain sparse or the data connection is unavailable, report that rather than rewriting the site on weak evidence.

## 3. Dec 5 directional recheck on the live site

- Reran only SD-E01 (the original email/PDF-to-Excel question, exact wording) in one fresh guest ChatGPT conversation with Web Search enabled and one fresh guest Gemini conversation using default Auto mode. Locale was not controlled.
- Result: 0/2 visible Specdest mentions and 0/2 official-domain citations, unchanged from the same Dec 4 prompt's 0/2. ChatGPT showed Microsoft Learn citations; Gemini's completed answer showed no visible source links. Both emphasized starting with a narrow, rules-based workflow and retaining human review for variable inputs. Keep this single-prompt checkpoint separate from the Jan 5 sample; it says nothing about the unreleased candidate, other prompts or actual citation volume.

## 4. Dec 5 15:00 JST release checkpoint

- Read-only Firebase Hosting check confirmed that the `live` channel still points to version `2a4beee9e4c6b8c6`, released Dec 4 at 17:15:29 JST. This identifies the current known-good version to record for a future rollback; no rollback was performed or tested. The separately tested candidate is still not deployed.
- The Search Console read still returned CLI exit 2. GA4 and Drive did not return records on this retry (upstream unavailable). No new visibility data or site changes. The agreed measurement-first review remains the priority.

## 5. Comparable dates for the first post-launch read

- **Search Console Web:** compare Nov 4–Dec 1, 2026 with Dec 5, 2026–Jan 1, 2027, inclusive, using only final rows and the same property, search type and segments. These are two 28-day windows. [Search Console reports daily results in Pacific Time](https://support.google.com/webmasters/answer/17011259?hl=en): the Dec 4 JST releases span Dec 3 and Dec 4 in Pacific Time, so exclude both dates. Re-query the Japan or query/page-specific baseline with matching filters; the saved 16 clicks / 100 impressions are property-wide. New guides have no pre-publication page baseline; track their first full post-release window separately.
- **GA4:** confirm the [property's reporting time zone](https://support.google.com/analytics/answer/14183469?hl=en) before pivoting daily reports, and use like-for-like session-source data. If GA4 reports in JST or Pacific Time, those same date ranges cover full days before and after the hub went live. Do not treat the prospective five-source event as equal to historical ChatGPT sessions.
- Record any release inside a window. If the joint candidate goes live before the end of that window, label it mixed-release and use a separate full 28-day window for the candidate. If the data is still preliminary or inaccessible on Jan 5, keep the citation-panel result separate and leave this report pending. Do not infer that a change in either direction was caused by the release.

## 6. Later measurement fix and passed joint candidate

- Dec 5 ~19:05 JST: AI EO `c7e877d` plus SEO `02e8a31` combine to tree `74d2f87499e88df0ff01bf778b3903793984cb4b`. In an exported scratch build, 16 referral fixtures, five SEO fixtures, 65 breadcrumbs, 25 guide checks, and Hosting's 65 live-route equivalents, 37 assets, six redirects and two 404s passed.
- The prior 14-test candidate dropped the known dotted ChatGPT source value from the page view. The new candidate retains it without allowing arbitrary dotted parameter values; the narrow test failed before fixing the code. No actual analytics records were sent in these tests, no branches were merged, and no deployment occurred. GA4 report access still needs to be restored to verify actual attribution.

## 7. GA4 acceptance without fake inquiries

1. Confirm read access to the Specdest property and check whether the developer traffic filter is already configured; do not change it implicitly. Keep the verified local queue result as a separate check.
2. On the approved release, verify a tagged landing without submitting Contact. Prefer a test stream if available. If a production debug visit is separately approved, record its timestamp and use [GA4 DebugView](https://support.google.com/analytics/answer/9333790?hl=en) to confirm one `ai_referral` with `referral_source=chatgpt`, `attribution_method=url_parameter` and the expected path. Do not count a debug visit as demand.
3. After reports process, compare existing session-source and event-name reports. Before depending on a provider-by-event report, check whether `referral_source` is already exposed as an [event-scoped dimension](https://support.google.com/analytics/answer/14240153). Do not create definitions or key events implicitly; if missing, the existing session-source view is the fallback. Keep `contact_submit` as a form event, not a count of distinct qualified inquiries.

## 8. Dec 5: Google data access restored

- The owner-approved change was limited to the Ubuntu Mini gog provider's default account. Through Base, verified Search Console Web and URL Inspection, GA4 and the Drive export. No restart, new scopes, production analytics events, indexing submissions or site deployment.
- Final Web data reached Dec 3 PT, too early to evaluate the full Dec 4 hub launch. Japan pre-launch baseline: 16 clicks / 94 impressions (Nov 4–Dec 1); GA4 still shows two ChatGPT sessions and zero key events for that interval. The exact Dec 2–5 Drive search returned the Dec 2 export only; live API reads are the primary measurement path.
- Google URL Inspection reports the AI and Business Systems services submitted and indexed. Both target guides, `/insights/email-pdf-to-excel-automation` and `/insights/internal-manual-search-guide`, returned URL unknown to Google as of the check. The site serves them correctly; do not treat this as an AI-engine citation result. Keep the Jan 5 prompt panel separate. No dedicated aggregate Google AI citation report was retrieved by these checks.

## 9. Dec 5 21:45:54 JST: approved joint batch went live

- Approved production release from source `203b853fd5b473ae737c30a8d1560e4ae45da114` (local `release/specdest-search-sprint-20261205`). Firebase Hosting live version `39f7fd18f25fecb5`, released 2026-12-05T12:45:54.642Z. Prior live version `2a4beee9e4c6b8c6` is the rollback reference; no rollback performed. GitHub main and the source branches were not pushed or rewritten.
- Frozen build and 21 regression tests passed, including 16 referral tests. The 25 guide check confirmed 15 known update dates and 10 guides without supported original date evidence. Production verified 65 routes, 37 linked assets, six redirects and two proper 404s; 14 selected paths and both JS/CSS bundles matched the release bytes. No downloadable CSV.
- The content/metadata, mobile-image and attribution updates are live. No contacts or analytics test events were sent; production GA4 receipt and improving rankings, citations or leads are not yet proven. The previously defined Dec 5–Jan 1 window now mixes hub and joint releases (Dec 5 includes a partial day, also in Pacific Time). Report it as a mixed-release comparison. For a full joint-release-only 28-day search window, start Dec 6 Pacific Time and end Jan 2 inclusive if no other release intervenes. Keep Jan 5 AI answers and Jan 7 traffic checks separate.
