# SEO and external presence — status and recurring TODO

Last reviewed: 2026-12-04, 22:30 JST. **This is the single source of truth for current Specdest organic SEO execution status.** The temporary Dec 4–7 sprint runs hourly at :30 JST, with the last check Monday at 08:30 JST. Outside the sprint, resume this workstream when requested.

## Current status

| Workstream | Status | Evidence / note |
| --- | --- | --- |
| Technical SEO | **Baseline verified** | The live sitemap has 65 URLs. A Dec 4 crawl verified all 65 URLs return HTTP 200 with exact canonicals and inbound internal links. The local sprint branch adds regression checks. |
| AI and system development pages | **Done — initial optimization** | Commercial descriptions, service content and related links implemented; search ranking/lead impact remains unproven. |
| Supporting articles | **Done — initial optimization** | Distinct snippets and contextual links from buyer-intent articles to services. |
| Case-study linkage | **Done** | 12 case detail pages link to their relevant service; the `/cases` index states some clients are confidential. |
| Google indexing requests | **Requested by user** | Both core service pages requested; Google indexing outcome **not verified**. |
| Production site | **Deployed** | Last verified live release: `3ffff1b`, Dec 4 JST. Later image and buyer-link improvements passed local checks but are not live. Documentation-only changes do not require deployment. |
| Google Search Console analysis | **Baseline captured; refresh blocked** | The Dec 4, 22:30 JST retry returned a CLI error, not an empty report. Historical commercial query/page evidence is in `commercial-seo-keyword-map.md`; do not treat it as a current trend. |
| GitHub corporate presence | **Done** | Website repository and `specdest-org` organization have Japanese descriptions and point to `https://specdest.com`; updates verified by GitHub API. |
| Japanese external profiles | **TODO / not submitted** | Qiita and Zenn are candidates, subject to authorized company accounts. No new public listing was registered. |
| International external profiles | **TODO / conditional** | Clutch and GoodFirms need verification of mandatory profile fields and company-only disclosures. |
| Third-party client proof | **TODO / approval dependent** | No new client names, logos, outcome numbers or testimonials published. |
| 比較ビズ old listing | **User-owned — out of scope** | User will contact 比較ビズ. Do not duplicate, contact or monitor as part of assistant's outreach unless asked. |

## Backlog (in priority order)

| ID | Priority | Owner | Action | Prerequisite / completion condition |
| --- | --- | --- | --- | --- |
| EXT-01 | P1 | User: account access; assistant: application | Create **Qiita Organization** with company bio and official link | Two authorized Qiita users, verified account login, privacy-safe profile; **done only when the organization is live and verified** |
| EXT-02 | P1 | User: account access; assistant: application/content | Create **Zenn Publication** `Specdest Tech` | Company-controlled Zenn account, publication acceptance; use original engineering articles and no private author/client information |
| EXT-03 | P1 | Assistant, then user approval if needed | Produce technical posts for Qiita/Zenn | Confirm technical facts and publication permissions, no confidential projects or duplicate/link-spam content; track actual URLs only after published |
| EXT-04 | P1 | Assistant, user supplies permission if available | Strengthen anonymous case studies, starting with AI chatbot, workflow platform and medical shift management | Publicly verifiable functionality/technical description; no private UI, metrics or reidentifying details without consent |
| EXT-05 | P1 | Assistant | Review GSC after indexing and periodically thereafter | Fresh, comparable 28-day data; use query×page, track service impressions, clicks, conversions; record the date and delta before editing pages |
| EXT-06 | P2 | Assistant | Evaluate **Clutch** and **GoodFirms** | No mandatory submission/publication of CEO name, private address, personal contact, invented pricing or staff count; confirm any profile is live |
| EXT-07 | P2 | Assistant | Find other reputable **Japanese** company-only media/directory opportunities | Confirm public field requirements before filling; prefer authentic editorial/industry mentions, avoid paid lead programs without authorization |
| EXT-08 | P2 | User: permission; assistant: implementation | Obtain client-approved quotes, logos, measurable outcomes or screenshots | Explicit authorization for each asset and claim. Anonymous case improvements remain allowed if non-identifying and verified |

## Do not do / deferred

- **User-owned:** 比較ビズ correction. No requests or follow-ups from us until user asks.
- **Privacy hold:** J-GoodTech requires identity details at application; イプロス can publicly expose corporate address; the WEBシステム開発会社データベース publishes representative/registry details. Do not submit these in the current no-personal-info workflow.
- **Commercial hold:** AIコモンズ and other paid leads require price/budget approval; do not assume registration is free for vendors.
- Never register, expose, or infer a CEO/representative name, home/old/private address, personal phone/email, customer identity, unaudited customer results, exact confidential screenshots, prices, or team sizes in third-party profiles.
- **Existing site disclosure:** `company/profile` and Organization JSON-LD display a company office address. Do not assert it is a home address; confirm suitability if the company wishes to change it. Separate MyCone legal disclosures may be mandatory and require legal review before editing.
- SEO improvements do not guarantee backlinks, Google indexing or rankings. No fabricated testimonials, rankings, citations or SEO metrics.

## Checkpoint during the sprint or when this workstream resumes

1. Read this file first and verify Git, website deployment, GSC data date, and live listing URLs.
2. Pick **one actionable TODO**; check published platform policy/privacy requirements as of the work date.
3. Use existing authorized accounts/tools and company-only factual copy; if permissions are missing, leave status `TODO` rather than claim an action happened.
4. Verify each accepted application, indexed URL or live backlink before changing its status. Preserve a dated proof/link and refresh the baseline after meaningful changes.
5. Update this file plus affected supporting docs; commit related changes. Deploy only when public website code/content changed.

**Detailed supporting documents:** `commercial-seo-keyword-map.md` (GSC and keyword map), `seo-authority-and-case-proof.md` (case evidence and outreach constraints), `seo-anonymous-cases-and-listings.md` (platform checks and ready-to-use company-only copy), `website-decisions.md` (approved corporate positioning, privacy and publishing rules).

## 2026-12-04 organic search sprint

- Live baseline: an unknown article path and a missing JavaScript URL both returned HTTP 200 with HTML; the fallback rewrite hid real 404s. The sitemap contained 54 URLs; the unsitemapped `/company/about` alias also returned HTTP 200.
- Local candidate: remove the catch-all rewrite, return a dedicated Japanese 404 page, and consolidate `/about` and `/company/about` into the canonical `/company` URL. This is not a live fix until deployed and verified. Firebase response precedence: https://firebase.google.com/docs/hosting/full-config#hosting_priority_order.
- After an approved release, check the status of valid pages, both aliases, a random missing article, and a missing asset on the public hostname. Next on-site check: verify internal HTML links and canonical targets across the sitemap.

- Dec 4, 17:30 JST: crawled the 65 live sitemap pages from release `3ffff1b`. All returned HTTP 200 with their exact canonicals; all had inbound links; no broken or redirected internal page links. The only non-page internal target was the intentional sitemap link. The local audit adds regression checks for these conditions (no production deployment needed). Next: refresh the commercial search baseline.

- Dec 4, 18:30 JST: Search Console returned an upstream error for both comparable final Web windows and the query-by-page request; no new data, not zero impressions. With ranking evidence unavailable, optimized the largest AI solutions page asset: same photograph and dimensions, WebP 239,002 bytes versus 539,002 bytes. Kept the original URL available. Verified the local build and Hosting response; no live change or speed/ranking claim. Retry Search Console before rewriting commercial copy.

- Dec 4, 19:30 JST: the dedicated Search Console tool now returned Unknown tool and did not appear in gateway discovery; the last Mac test reported missing OAuth client configuration. Did not assume weaker rankings or change commercial copy. Checked live HTML and resource headers on Solutions and Company; chose the two measured JPEG payloads instead of repeating the site crawl or speculative metadata changes. Equivalent WebPs retained displayed dimensions and original JPEG URLs: combined 717,678 → 263,630 bytes. Local build, audits, route/image delivery and visual-difference checks passed; not deployed. A smaller response is verified, not an improvement to Core Web Vitals or rankings.

- Dec 4, 20:30 JST: the existing Drive reporting output remains unverified (authenticated read not available), and the Search Console tool did not appear in discovery. Using the historical commercial keyword map as a prioritization prior, audited nine live business-system routes. Four relevant solution/challenge pages had no body links to the primary business-system service or an implementation guide. Added eight contextual links on those pages only, preferring the confirmed buyer-path gap to further speculative metadata or asset changes. All 65 routes and the 8 exact links passed locally; not deployed. Historical impressions are not a new trend.

- Dec 4, 21:30 JST: fresh commercial query-by-page data still unavailable via the Search Console connector. Checked the live baseline (65 sitemap URLs, representative 200/404 responses) and verified the source branches could be tested together. Compared additional edits against checking release regressions; prioritized a reproducible check of the already-tested buyer links, image changes and instrumentation instead of making unsupported copy edits. Tested an exported candidate from SEO 44a6f99 and AI EO 46a767f, tree 9a68d100b193fa5ab9871495cfdfb93f9c65576f, based on live 3ffff1b. Combined check: 65 pages, six redirects, two real 404s, 16 contextual links, three image variants, structured breadcrumbs and 14 referral tests. No branches were merged and nothing was pushed or deployed. Recheck upstream and test the candidate again if either branch changes before any authorized release.

- Dec 4, 22:30 JST: the Search Console tool reappeared in Base discovery, but the minimal request, final Web totals, and Japan query/page requests all failed with CLI exit 2 (`INVALID_ARGUMENT`). Verified 65 live sitemap URLs. With no new ranking data, reconciled the status summary with the production release, local-only changes and actual sprint schedule rather than editing commercial pages. Restore read access and rerun comparable Web windows before using rankings to prioritize copy changes.

- Dec 4, 23:30 JST: Japan query/page reporting still returned `INVALID_ARGUMENT`. Live robots.txt declares the canonical sitemap; HTTP and www redirect to HTTPS apex, and the two Firebase default hosts return the apex canonical on the sampled automation page. No evidence warrants changing host rules or commercial copy. Added release checks for accidental noindex on public routes (meta directives and Hosting headers) and a missing canonical sitemap declaration in robots.txt. Four fixtures and the 65-route local audit and Hosting smoke passed, including six redirects and the intentional noindex on real 404s. No public files changed and no deployment is needed for these checks.

- Dec 5, 00:30 JST: Search Console still returns `INVALID_ARGUMENT`; no refreshed rankings. Sampled homepage and all four commercial services: the home hero already has a mobile variant, and AI development still serves the 539,002-byte original photo in production. The current local candidate already reduces it to 239,002 bytes. Prioritized a 960 px responsive WebP (116,790 bytes) for smaller display sizes on AI development and AI solutions; retained the full-size WebP and original URL. Chromium at 390 px/DPR 2 selected the 960 px variant; at 1440 px/DPR 2 it selected the full-size image. The tested mobile payload saves 422,212 bytes versus live, or 122,212 versus the previous candidate. All 65 routes passed locally. No changes are live and no improvement in site speed or rankings was measured.

- Dec 5, 01:30 JST: commercial Search Console query/page data remained unavailable. Chromium reproduced a rendering issue on the live homepage: the featured case and six other reveal containers are transparent when JavaScript fails or is blocked, despite their text being present in HTML. Fixed the visual fallback instead of changing copy or rankings: content is visible by default, and animation activates only on intersection, with reduced-motion and keyboard focus respected. Chromium verified the live failure and the local no-script, no-observer, reduced-motion and ordinary animation cases. All 65 pages passed locally. Not deployed; indexing and ranking effects are unmeasured.

- Dec 5, 02:30 JST: Search Console still returned `INVALID_ARGUMENT`; the live sitemap still lists 65 URLs. Four new implementation areas had changed since the last joint check, so prioritized combination testing before further edits. Exported a conflict-free snapshot of SEO `707f4fa` and AI EO `960b71d` on the deployed `3ffff1b` base, tree `3c1f348a83044dafa66bf48da38cf9c2d13793d3`. Frozen install and build, four SEO fixtures, 14 referral tests, 65 breadcrumbs, 25 guide publishers/dates, 65 Hosting 200s, six redirects and two 404s passed. The integrated Hosting smoke also verified the homepage fallback CSS, the 116,790-byte responsive image, PoC/case links, and business service navigation. Neither branch was merged; nothing was pushed or deployed. To reproduce, archive the exact tree to a scratch directory, run `pnpm install --frozen-lockfile`, `pnpm run check`, the referral, breadcrumb and article scripts, then use the demo Hosting emulator with `node scripts/hosting-smoke.mjs`.

- Dec 5, 03:30 JST: both the read-only Search Console property lookup for `sc-domain:specdest.com` (no date or dimension filters) and the Japan query-by-page request returned CLI exit 2 / `INVALID_ARGUMENT`. The gateway does not expose enough detail to distinguish the underlying cause; this is not evidence of zero impressions or a query-filter problem. Crawled all 65 live URLs: all returned 200, with no duplicate titles or descriptions and no noindex response header. No supported metadata edit emerged; kept the current candidate unchanged, and did not deploy.

- Dec 5, 04:30 JST: Search Console property lookup still failed. Checked the 65 live pages and 36 unique image, media-variant, script, and stylesheet URLs linked from their HTML. All 36 returned 200 without an HTML error body type. The largest JPEGs already have local replacements, so added a Hosting release check for missing or wrong-type assets rather than further compressing images or changing copy. All 37 candidate assets passed; temporarily withholding the new responsive image made the test reject the build, and the image was restored. Checks and docs only; no deployment needed.

- Dec 5, 05:30 JST: Search Console property lookup still failed. Checked the live case index and four matching case pages; all load the same four legacy JPEG assets identified in the asset inventory. Re-encoded those four existing photographs to WebP, preserving the 1200×630 dimensions, originals and source records. In the local build, their total payload when all four are loaded falls from 403,906 to 310,132 bytes (93,774 bytes saved, 23%). Exact asset references on the case index and detail pages, image pixel comparisons, 65 page checks and 37 asset responses passed. Not deployed; no live speed or ranking gain measured.

- Dec 5, 06:30 JST: live sitemap still lists 65 pages; Search Console property lookup still returns CLI exit 2. Since the 02:30 joint check, both branches changed in their public assets or content, so prioritized one clean release-candidate test. The combined SEO `b30a4f8` and AI EO `d2701cc` tree `da5d37260d3f305ac5c4acb757f789a4b43b429b` passed frozen install, build, 4 audit fixtures, 14 referral tests, 65 breadcrumb routes, 25 Article checks, 65 Hosting routes, 37 assets, six redirects and two real 404s. Specifically verified the four case image references, homepage fallback, Insights starters, automation FAQ, AI adoption content and a PoC source citation. No site edits were made this run, no branches were merged, and nothing was deployed.
