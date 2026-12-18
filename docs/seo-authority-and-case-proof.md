# External authority and case-study evidence — reference plan

Updated: 2026-11-07. **Current TODO/status belongs in `seo-status-and-todo.md`**; this document records candidate/evidence reasoning. Commercial rankings and the baseline Search Console numbers are documented in `commercial-seo-keyword-map.md`.

## 2026-12-08 — Sprint day 1: all-case evidence audit

Scope: public case content in `src/site.tsx` at `0fb30c1` (production content unchanged since Dec 6 release) and direct HTTPS GET of all 12 live case URLs. All returned 200, exposed service links, the case evidence section and the explicit illustrative-image disclaimer. The website content is first-party evidence, not independent customer validation. No private source repos, actual customer screenshots, approvals or outcome records inspected. Treat unknown delivery/use or outcomes as unknown; ongoing development periods do not establish production use. No new disclosure is authorized.

| Case slug | Publicly described implementation / context | Public evidence boundary and strongest next asset | Sprint priority |
| --- | --- | --- | --- |
| line-chat-automation | LINE intake linked to downstream processing; ongoing engagement since 2018; existing three-stage public-facts diagram | Confirm actual downstream functions, input/output and handoff or deployment stage; approved non-identifying architecture/flow. No PDF/Excel equivalence or measured savings demonstrated. | P0 |
| ai-chatbot | AI context, existing web feature integration, answer presentation; support since 2025 | Approved architecture or concrete implemented AI integration and verified delivery stage. RAG, production use and metrics explicitly outside current disclosure. | P0 |
| medical-shift-management | Node.js/React web system; clinic, shift and payment management described | Approved anonymized module/workflow map, implementation or operational status. No claim of Excel migration, actual patient data or measured outcome. | P0 |
| workflow-platform | Continuous web/workflow platform development since 2023 | Identify one actual shipped business workflow and its data/roles; no precise order/inventory migration or outcome established. | P1 |
| advanced-rd-poc | C++/OpenCV/OCR/IoT technical experiments and prototypes | Confirm which OCR input/output and evaluation were actually tested; PoC only unless separately substantiated. No customer PDF-to-Excel production implementation demonstrated. | P1 |
| ecommerce-platform | Ongoing EC platform/master-data team and operating functions since 2023 | Confirm concrete master-data integration or delivered workflow; not evidence of spreadsheet migration. | P2 |
| shift-scheduling-system | Shift creation, work conditions, management functions | Approved real rules/data-flow example; actual predecessor system and adoption unknown. | P2 |
| stroller-sharing | Node.js/React Native/IoT; rental, payment, inventory and box remote control | Approved lifecycle architecture; relevant integration/inventory experience, not SME order migration. | P2 |
| ios-search-ads-optimization | Node.js/React; campaign management, keyword recommendations and analytics | Approved decision workflow or recommendation evaluation; no performance improvement metric verified. | P2 |
| content-optimization | Long-term web/app optimization product support since 2018 | Client-approved product reference or shipped functionality; no independent testimonial or outcome metric. | P2 |
| dog-face-recognition-ai | Computer vision R&D, iterative evaluation and development since 2021 | Approved evaluation method/milestone; no accuracy, granted patent or production claim. | P2 |
| video-cv-platform | Node.js/React; video CV, interviews, payment and evaluation | Approved recruitment workflow or shipped module reference; no adoption or commercial outcome verified. | P2 |

### Competitor evidence (Dec 8 public search, not another AI panel)

- JP-01 baseline cited SAiLabs: https://corp.sai-labs.co.jp/cases/ — page self-reports 77 examples, describes specific workflows, scope and operating stage; anonymous cases are viable. It also has demonstrations; no reason to imitate pricing or volume.
- JP-02 baseline cited 東洋: https://system.toyo-group.co.jp/case — specific before/after example for a 20-person manufacturer, Excel/manual order and delivery tracking replaced with a system and barcode inspection; qualitative reduction in input burden/errors is provider-reported.
- JP-03 baseline cited Classmethod: https://classmethod.jp/cases/imv-rag/ — named IMV case, internal RAG in Google Chat, two-month development stated by provider.
- Additional ordinary web-search results (not actual AI citations or verified Google Japan rankings): https://www.itochuiis.co.jp/service/hojin/agent/dx-all/2050/ describes a concrete Excel inventory discrepancy; https://www.iftc-svc.co.jp/case/RAG_case_01.html describes Slack/RAG knowledge retrieval; https://www.gugen-hd.com/works/enterprise-document-rag-poc describes a document-search PoC. These reinforce buyer-intent specificity, not a proven AI selection mechanism.
- Dec 8 JP-03 recorded FLY and スグレル as named providers but exact citation URLs are not preserved. Do not count independently located service URLs as AI citations. No complete competitor transcript set exists in the inspected records.

### Decision and next execution gate

Start with LINE: it is the closest existing evidence for workflow automation, with a real published flow and long engagement. Ask internally whether one non-identifying downstream input/output or implemented integration can be substantiated and cleared. In parallel, check whether the AI chatbot actually used document search and whether the medical case had an actual migration/integration workflow. If no new facts are available, do not restate the same claims or add invented detail. Medical is prioritized over the general workflow platform because the current page names concrete business modules.

If the RAG evidence gap remains after the audit, propose one company-owned small internal-document-search demo with synthetic materials, source references, abstention and a fixed evaluation set. A demo is not customer evidence. Do not build or publish until the next scope gate is approved. No external outreach, code change, new content, release, indexing request or AI-panel rerun in this pass.

## Dec 8 — Evidence acquisition gate (internal, no outreach)

The existing agent audit `03-geo-evidence-result.md` confirms the published case boundaries and public competitor sources; no actual client evidence was supplied in that audit. A scoped, read-only Drive metadata search for names containing 導入事例, 事例公開, case study or case-study returned zero results on the available account. This is not proof that project records do not exist. No private client repositories were inspected by guessing identities.

To unlock the highest-priority case, obtain one internally authorized, non-identifying artifact for LINE intake → downstream processing. For example, a real redacted screen showing the downstream state or an approved factual flow with a source record. Owner/project lead should confirm actual input, processed output, handoff, delivery stage, and the exact facts permitted for public use. Leave unknown values blank. Do not infer implementation or permission from a public case summary. The chatbot's RAG status and medical system's actual migration remain unverified; do not recast them as those projects.

The Japanese technical draft now contains the complete runnable synthetic baseline and was extracted and independently executed (9/9). It can be published without hosting a demo or making a new GitHub repository. Zenn Free publication requirements checked from the official site; author/account authorization and release permission remain open. A generative demonstration remains separate: existing Desktop model service is inactive and disabled, loopback 8082 connection refused, and private 8082 health/models requests reset. Existing 8081 returned 401; it is the separate System 1 extraction service, not a substitute. No service activation, credential change, third-party inference or expense. Use the existing reviewed model acceptance workflow only after authorization.

## Dec 13 — LINE case acceptance evidence (EXT-04 / EXT-08)

Use one existing acceptance record to verify what happened after the LINE intake. The [live case](https://specdest.com/cases/line-chat-automation) establishes the connection to downstream processing. The [design guide](https://specdest.com/insights/line-intake-automation-design) describes possible patterns. Its duplicate handling, exception handling and status examples cannot substantiate features of this project.

The project lead can complete the fields below from one dated acceptance record or an already authorized redacted screen. Keep the evidence itself in the project’s authorized private location.

| Field | Minimum evidence |
| --- | --- |
| Source and reviewer | Private record reference or revision, observation date, and who can confirm the record. |
| LINE input | One representative event category or a synthetic test input linked to the actual acceptance record. |
| Observable downstream result | One system action or state change, the expected result, and what the record actually shows. Identify any human approval step only when evidenced. |
| Delivery stage | The environment or stage named by that record, such as acceptance testing or production. Leave the stage unspecified when the source does not establish it. |
| Public wording | The exact anonymized sentence cleared by Matar or the relevant rights holder. Keep the record identifier, client identity, payloads and screenshots private unless separately cleared. |

Internal copy scaffold for the approval review:

> LINEで受け付けた［公開できる入力の種類］を［公開できる後続処理］につなぎました。［公開できる確認工程］で、［記録で確認できた結果］を確認しました。

The first sentence can be approved independently if only the delivered integration has evidence. Reserve any new result sentence for a matching acceptance record. Keep metrics out until a separately approved measurement establishes them. A scope-limited Drive title/content metadata lookup for LINE acceptance terms found no matches on Dec 13. No source record, observation or public wording has been approved.

## Changes completed in this pass

- Each of the 12 existing case-study pages now links back to one relevant, published service page. This reinforces the connection between actual work and commercial services without inventing results or customer identities.
- Existing case descriptions, project periods, team structures and client anonymity remain unchanged. Source claims are not expanded solely to attract search traffic.
- The site already has background, approach, implementation, demonstrated capabilities and selected factual project details. The missing differentiator is **independently verifiable outcomes or approved client testimony**.

## Prioritized evidence to acquire — approval required before publishing

| Priority | Existing case              | Evidence to request                                                                                                                      | Public version after approval                                                          |
| -------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| P0       | `ai-chatbot`               | Client permission to describe deployment/use, approved product screenshot, scope of AI integration; optionally a qualitative buyer quote | Named or anonymous story with approved factual business context and technical approach |
| P0       | `workflow-platform`        | Approved screenshot/diagram, scope of delivered workflows, confirmed relationship details and (if permitted) outcome measures            | Stronger ongoing platform case linked to business system development                   |
| P0       | `medical-shift-management` | Approved anonymized workflow image, specific shipped modules and operational verification                                                | Concrete enterprise workflow example without confidential patient/client data          |
| P1       | `content-optimization`     | Permission to mention client identity, cite public product, or report approved non-sensitive results                                     | Long-term enterprise collaboration reference                                           |
| P1       | `dog-face-recognition-ai`  | Approved R&D milestones and whether any measurable recognition results can be published                                                  | Research and AI delivery proof without invented accuracy figures                       |

Keep client names, logos, screenshots, testimonials, costs, KPIs, patents, dates, and project outcomes private until the appropriate holder approves public use. Aggregate or anonymize where needed; do not infer metrics from internal descriptions.

## External profile candidates (review before registration)

1. **Clutch** — https://clutch.co/get-listed. Official help: https://help.clutch.co/en/knowledge/get-listed-on-clutch. A free basic profile is available and can show services, company information and approved client reviews. **Important:** Clutch's current basic offer says it does **not** include a website link from directory pages. Do not treat a free Clutch listing as a guaranteed backlink. Complete/claim only with approved factual details; pricing, project minimums and employee counts must be verified.
2. **GoodFirms** — https://www.goodfirms.co/get-listed. Official listing help: https://help.goodfirms.co/how-can-my-business-get-listed-on-goodfirms/. Free submission and research review are available. Check whether a company profile already exists before creating another. Only choose approved service categories, and verify live outbound links if accepted. No guaranteed acceptance or SEO lift.
3. **Google Business Profile** — https://support.google.com/business/answer/13763036. **Conditional, not an automatic registration target.** Google requires in-person customer contact during stated hours; online-only businesses and virtual offices without actual eligible operations must not create a listing. Verify eligibility, staffed office or real service-area visits before proceeding.
4. **Direct earned mentions** — Seek consented links from active clients, project partners, professional communities and verifiable published collaborations when they genuinely reference Specdest's role. Prefer a relevant editorial mention over a bulk low-quality directory campaign.

## Tracking

- Record: platform, application/claim URL, profile owner, approved business details, submission date, review status, final live URL, outbound link presence and referring-domain quality. Do not mark any listing as live until observed.
- Baseline: GSC export `specdest.com-Performance-on-Search-2026-11-06` with 67 impressions for `/services/ai-automation-development` and only 1 for `/services/business-system-development` over three months. Those aggregates are not rankings for specific queries.
- Recheck Search Console over matched 28-day windows after indexing/re-crawling: service impressions, query-page positions, clicks and organic inquiry conversions. Link additions do not guarantee rank gains.

## Prerequisites (check status in `seo-status-and-todo.md`)

- No external profiles were created or submitted: business-owner login, verification and factual profile approval are required.
- No client requests or public testimonials were sent/published: explicit permission and supporting evidence are required.
- No new metrics or third-party endorsements were added to the website.


## 2026-11-07 listing workflow update

The current Japanese-first, no-personal-details submission eligibility, hard blockers and the company-only profile copy live in [`seo-anonymous-cases-and-listings.md`](seo-anonymous-cases-and-listings.md). Do not interpret the directory shortlist above as approved registrations. The user is handling the existing 比較ビズ listing independently.


2026-11-07 update: The public GitHub website repository now has a Japanese corporate service description and `https://specdest.com` homepage link. A Japanese directory originally shortlisted for free listing was held after verifying that it publishes representatives and street addresses from public company records. See `seo-anonymous-cases-and-listings.md` §8 for evidence and submission state.


2026-11-07 Japanese-first status: verified **Qiita Organization** (free; address optional, two authorized users required) and **Zenn Publication Free** (company brand/links without a required public street address; application and content required) as suitable privacy-first channels. Updated the public GitHub organization description and homepage. Neither Japanese channel was submitted because authorized member accounts were not established. See `seo-anonymous-cases-and-listings.md` §9 and the active backlog in `seo-status-and-todo.md`.
