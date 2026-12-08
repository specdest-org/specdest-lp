# Specdest commercial SEO — keyword-to-page map

Baseline: 2026-11-06. Active status/backlog: [`seo-status-and-todo.md`](seo-status-and-todo.md). Inputs: Google Search Console export `specdest.com-Performance-on-Search-2026-11-06` (Google Drive), **Pages**, **Queries** and **Filters** tabs; `Last 3 months`, Web search. These are separate aggregated dimensions, **not a query-by-page join**. Positions are averages across observed search impressions and are not rankings for a named keyword. Query counts are impressions, not search volume. The report largely predates the November 6 service-page edits, so it cannot measure their outcome.

## Observed page-level baseline (GSC export, last three months)

| URL                                                    | Clicks | Impressions |    CTR | Avg. position | Interpretation                                                                                                                 |
| ------------------------------------------------------ | -----: | ----------: | -----: | ------------: | ------------------------------------------------------------------------------------------------------------------------------ |
| `/`                                                    |     21 |          60 |    35% |          2.63 | Strong for the queries actually shown; does not demonstrate non-brand category rankings                                        |
| `/company/profile`                                     |     17 |          83 | 20.48% |         19.95 | Existing organic visits are concentrated on company information, not service inquiries                                         |
| `/services/ai-automation-development`                  |      1 |          67 |  1.49% |         61.63 | Highest-priority commercial page with measurable impressions but low visibility                                                |
| `/services/business-system-development`                |      0 |           1 |     0% |             7 | Too little data for a credible position assessment; improve discovery and watch growth                                         |
| `/insights/how-to-choose-system-development-company`   |      0 |          21 |     0% |         86.19 | Relevant procurement article with weak average ranking                                                                         |
| `/insights/excel-to-business-system`                   |      0 |          15 |     0% |          56.8 | Supporting article with modest visibility and clear service intent                                                             |
| `/insights/system-development-cost-guide` (legacy URL) |      1 |          66 |  1.52% |         78.29 | Historical URL has a redirect to the current non-price article; wait for Google to consolidate before deciding further changes |

Relevant query signals: `ai 導入 支援 業務自動化` (42 impressions; avg. position 63.02), `技術選定` (22; 29), `システム開発会社 選び方` (17; 85), `エクセル業務 システム化` (14; 58.64). Do not assume these query rows all appeared on the page listed alongside them above.

## Prioritized work

1. **P0 – AI service page:** strengthen navigational paths from existing AI guides and continue observing impressions, clicks, and position; do not manufacture AI case outcomes.
2. **P0 – System development:** link procurement and Excel articles to the existing commercial service page; 1 impression is a discovery/data sufficiency problem, not evidence of good ranking.
3. **P1 – Buyer-intent guide:** write a distinctive description and connect the guide directly to development services and verified cases.
4. **P1 – Legacy URL consolidation:** keep the 301 redirect from `system-development-cost-guide` to the current non-price guide; check GSC indexing later. Do not recreate price-led content merely to chase historical impressions.
5. **P2 – Authority:** obtain verifiable, relevant client mentions/case references and monitor independent links. Do not purchase spam backlinks or invent testimonials.

## Commercial landing-page ownership

| Search intent / target Japanese queries                                                                            | Primary URL                                                                    | Supporting pages                                                                                                | Action                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Company category: `システム開発会社`, `受託開発会社`, `システム開発 パートナー`                                    | `/services/business-system-development`                                        | `/`, `/solutions/business-systems`, `/cases/medical-shift-management`, `/cases/workflow-platform`               | Strengthen title, H1, company-category language and verified cases; keep homepage brand-first                  |
| Business system projects: `業務システム開発`, `システム リニューアル`, `既存システム改修`                          | `/services/business-system-development`                                        | `/services/web-system-development`, `/solutions/system-improvement`, `/challenges/improve-existing-system`      | Explain project scope, integration and improvement; avoid competing service pages targeting identical keywords |
| AI consulting / adoption: `AIコンサルティング会社`, `AI導入支援`, `生成AI導入支援`                                 | `/services/ai-automation-development`                                          | `/`, `/solutions/ai-technology`, `/challenges/ai-adoption`, `/cases/ai-chatbot`                                 | Explain discovery, adoption decision, PoC and implementation without asserting AI is always needed             |
| AI automation: `ai 導入 支援 業務自動化` (42 impressions), `ai 業務 自動化` (4), `ai開発 依頼 業務改善 効率化` (4) | `/services/ai-automation-development`                                          | `/solutions/automation`, `/insights/generative-ai-business-introduction`, `/insights/ai-poc-before-development` | Link to practical guides and project evidence                                                                  |
| System development vendor selection: `システム開発会社 選び方` (17), `システム 開発 会社 選び方` (2)               | `/insights/how-to-choose-system-development-company`                           | `/services/business-system-development`                                                                         | Keep the article informational; connect its readers to the commercial service                                  |
| Excel replacement: `エクセル業務 システム化` (14)                                                                  | `/insights/excel-to-business-system`                                           | `/services/business-system-development`, `/solutions/automation`                                                | Retain practical article and relevant service links                                                            |
| Requirements/technology evaluation: `技術選定` (22), `技術選定 支援` (1), `rfp 要件定義` (1)                       | `/challenges/technology-selection`, `/insights/system-requirements-before-rfp` | `/approach`, both commercial service pages                                                                      | Keep problem-based intent, not primary category positioning                                                    |
| Product launch: `新サービス開発` (13), `システム開発 mvp` (1)                                                      | `/services/mvp-development`                                                    | `/solutions/product-development`                                                                                | Separate product-development intent from business-system procurement                                           |
| Pricing / costs: `業務システム 費用` (7), `ai システム開発 費用` (3), others                                       | Existing articles only where relevant                                          | Relevant commercial service pages                                                                               | Do **not** reintroduce cost-range landing pages; brand decision prohibits price-led positioning                |
| Unrelated queries: `dog face recognition`, `content optimization system`, `intitle:"会社概要" "080-" or ...`       | Existing cases/company information                                             | —                                                                                                               | Do not optimize company homepage around these; monitor only                                                    |

## Boundaries and follow-up measurement

1. Use `/` for the overall category statement and the two service pages for commercial intent. Avoid cloning a new page for `AI導入支援会社` or `受託開発会社` solely for a keyword variant.
2. Preserve the premium company brand, fixed hero, navigation, design and legitimate evidence. No invented outcome metrics, customer claims or guaranteed rankings.
3. Measure **query × page** after indexing using a GSC query filter and Pages breakdown (or Search Console API dimensions `query,page`) for the same date range; two separate tabs do not establish a join. This export is an aggregate baseline, not proof of which URL ranks for each query.
4. Compare 28-day and 90-day windows for target commercial queries; prioritize growing impressions and improved average position and qualified contact conversions, rather than raw blog clicks.
5. Next candidates only after page-level evidence: clarify internal links from buyer-intent articles and evaluate whether the development/AI pages need more proof (approved project screenshots, verified case outcomes, detailed engagement process). Do not publish speculative case metrics.

## Verified query-to-page signals — November 23, 2026

Direct Search Console API data for October 25–November 21, 2026 (Web, worldwide) now resolves the November 6 export's missing query × page attribution. See `seo-measurement-plan.md` for the adjacent 28-day comparison and conversion caveats.

- `/services/ai-automation-development`: 29 impressions, 1 click, average position 68.41. `ai開発 依頼 業務改善 効率化`: 6 impressions, position 16.50; `ai 業務自動化`: 9 impressions, position 87.22.
- `/services/business-system-development`: 7 impressions, 0 clicks, average position 41.86. `業務システム 受託開発 事例`: 3 impressions, position 46.00; `システム 受託開発`: 1 impression, position 20.00.
- Both pages already have targeted metadata, H1, related articles, case links and CTAs. Reassess after qualified-lead reconciliation and another complete 28-day period; avoid page cloning, unverified case claims or speculative copy rewrites.

Privacy-filtered query rows may not add to page totals.

## 2026-12-04 business-system discovery check

Live body-link audit: effective links from the three existing buyer articles and the workflow case already point to the business-system service. Four distinct solution/challenge pages did not. The candidate added all four links to the existing commercial owner (/services/business-system-development) and added existing procurement, modernization or Excel guides. Dec 6 16:30 JST: these links are verified in live release `9331cdfbe5e8003a`; every linked guide also points to the service and Contact. No primary URL, keyword ownership, title, or Search Console baseline was changed.

## Dec 5: Japan-only pre-launch baseline

Re-read `sc-domain:specdest.com` with the approved read-only account on Ubuntu Mini: Nov 4–Dec 1 inclusive, Search Console final Web, Japan country filter, all devices. Property total (`DATE`) was 16 clicks / 94 impressions. Visible `QUERY,PAGE` rows covered only 46 impressions and no clicks, so do not use that sum instead of the property totals.

| Service | Clicks / impressions in PAGE report | Visible query×page rows |
| --- | ---: | ---: |
| AI & Automation Development | 0 / 22 | 9 |
| Business System Development | 0 / 9 | 5 |
| Web System Development | No row returned | No row returned |
| MVP Development | No row returned | No row returned |

This is a small sample predating the December hub launch, not evidence of a title problem or a ranking trend. The Jan 7 review keeps Dec 5–Jan 1 inclusive (Pacific) as the original 28-day rollout window. Dec 5 Pacific includes hours before the guide/Contact release. If FINAL coverage is available, also compare Dec 6–Jan 2 Pacific as the first full 28-day window after that release, using the same filters and dimensions and reporting both windows separately. Annotate later releases; neither window establishes causality. This baseline was captured using an explicitly selected account. After the approved Dec 5 provider update, the default-account gateway read also succeeded.

- Dec 6 index baseline: the Product Development solution plus MVP and Web
  System Development services are indexed under their exact live canonicals.
  Google last crawled these pages before the Dec 6 20:09 JST buyer-path
  release. Keep them separate from the two AI guides' earlier unknown status;
  sitemap fetches do not update index evidence by themselves.

- Dec 6, 22:30 JST: closed the legacy cost URL follow-up for this pair.
  Search Console reports the old URL as a redirect and the replacement
  `/insights/system-development-before-starting` indexed on its own canonical.
  The live redirect remains one 301 and the destination connects to Business
  Systems and Contact. Retain the redirect; historical impressions at the old
  URL are not a current rank or a reason to revive price-led copy.

- Dec 6, 23:30 JST: URL Inspection confirms all three supporting intent
  pages (`how-to-choose-system-development-company`, `excel-to-business-system`,
  `system-requirements-before-rfp`) indexed as their exact canonical URLs.
  Live HTML links each guide to Business Systems and Contact, so preserve
  ownership and wait for joined query × page data before editing snippets.

- Dec 7, 03:30 JST: the four live service pages have distinct titles and
  descriptions. In the Jan 7 Japan Web query × page review, check whether
  relevant queries repeatedly land on both Business Systems and Web Systems
  before considering a rewrite. Similar wording alone is not evidence of
  competing pages; keep a missing or sparse sample inconclusive.
