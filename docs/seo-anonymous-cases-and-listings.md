# Anonymous case studies and directory listings — privacy-first execution

Updated: 2026-12-08 (comparison-site direct HTTP verification; other research as of 2026-11-07). **See `seo-status-and-todo.md` for active TODO and status; this is a historical research/operational reference.** This is the operational plan for increasing Japanese presence without disclosing a representative's identity or personal address. Never use this document to infer authorization to disclose client details or register private identity data.

## 1. Anonymous case-study precedents and copy rules

Examples reviewed on 2026-11-07:

- [株式会社リテラル — 開発事例](https://www.literal.jp/system/cases/index.html): explicitly avoids client names; focuses on existing workflow, actual implementation and operational change.
- [Leapcom — 事例](https://www.leapcom.co.jp/cases): some client identities intentionally anonymized and described by industry or role.
- [Paddy & Water — 支援事例](https://www.pnw.jp/支援事例一覧-2/): says names are anonymized under confidentiality obligations; uses industry and project conditions.

**Preferred case structure:** `業界・事業の種類` → `現場の課題` → `実装した機能・技術的判断` → `検証済みの到達点` → `関連サービス`. Use generic, accurate customer descriptions such as `医療法人向け` (already supported by the existing case) or `国内企業向け`. Do not use industry, market size, company status, or other identifying facts unless verified and permitted for release. `大手食品メーカー` and `上場企業` are *claims*, not anonymization tricks; never invent them or imply project scope, results, or client permission. Consider reidentification through combinations of sector, exact team size, dates, region, and niche implementation. Avoid screenshots with personal data, company branding, distinctive UI, or trade secrets.

**This pass:** added a short explanatory disclosure to the `/cases` index. The existing 12 case studies remain anonymous, with no new customer categories or result figures invented. The supporting service links were already added in `e6013a7`.

## 2. Public-privacy discovery (2026-11-07)

- **Specdest site:** `/company/profile` publishes *business* contact details, including the corporate office address; `scripts/prerender.mjs` publishes the same corporate location in Organization JSON-LD. No CEO/representative name was found in the reviewed site source. Review whether the business address is genuinely suitable for public business use; do not replace it with a private address.
- **Existing 比較ビズ profile**: [business listing](https://www.biz.ne.jp/company/specdest/) previously displayed a representative name and legacy address. The user contacted the operator on 2026-11-17. In the response shared on 2026-11-19, the operator confirmed login/email shutdown and Google/Yahoo/internal-search exclusion settings; external search updates may take 2–3 business days. **Dec 8 direct checks of the company and goods URLs returned HTTP 404; cached search results remained. Actual deindexing is not verified.** Do not republish legacy/private data, create a duplicate listing or send another request.
- **Existing MyCone legal disclosure:** [site disclosure page](https://mycone.jp/deal) includes a representative name. It is a *separate operated service* and may fall under Japanese commercial disclosure obligations. Do **not** blindly remove legally mandatory fields. Have counsel review the required legal disclosure fields and any compliant alternative publication procedure first.
- **Public corporate registries:** government and derivative registry sites may expose the registered **corporate** address by law. Do not assume an SEO profile correction can suppress government records. Never add or republish a personal address.

**External listing privacy gate:** Public fields may contain only company name, brand summary, official website, general business mailbox, approved services, and approved non-identifying case references. Do not use CEO/representative name, personal emails, private/mobile numbers, personal/home/former addresses, DOB, or client identifiers. If a provider requires personal ID, name, street address, employee count, project minimum or hourly price: **stop** rather than guessing or substituting false values. Confirm the provider's public vs private data treatment and corporate information suitability before submission. Keep credentials, platform sessions, personal documents, and approval records outside the public repository.

### Draft for the existing 比較ビズ listing correction

To send through the account dashboard or official operator support **only after account ownership is verified**. This text does not repeat private information and is not itself a submitted request:

> 件名：掲載中の企業情報の修正・非公開依頼（Specdest株式会社）
>
> 比較ビズ運営ご担当者様
>
> 弊社の掲載情報（https://www.biz.ne.jp/company/specdest/）について、代表者氏名および旧所在地の公開を停止し、該当項目の非表示または掲載ページの取り下げを希望します。必要な本人確認や管理権限の確認手順をご案内ください。なお、確認に必要な個人情報の送付方法は、公開ページではない安全な経路をご指定ください。
>
> Specdest株式会社 / info@specdest.com

Do not include the old address or a personal name in the initial email. Do not falsely claim a correction has been accepted before it is observable publicly.

## 3. Japanese presence — ranked opportunities

| Platform                            | Official starting point                                | Assessment                                                                                                                                                | Next step / limitation                                                                                                                                                                             |
| ----------------------------------- | ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **比較ビズ**                        | https://www.biz.ne.jp/company/specdest/                | Existing public listing, currently undesirable personal/legacy data exposure                                                                              | **Operator settings completed (2026-11-19 response); search deindexing and public URL removal not verified. No reply needed**                                                                                       |
| **J-GoodTech / ジェグテック**       | https://jgoodtech.smrj.go.jp/pub/ja/deal/              | Government-linked platform, free subject to screening; official application guidelines require representative name, corporate address and a named contact | **HOLD — user restriction:** do not transmit identity details; the reviewed application does not satisfy the permitted company-only fields                                                         |
| **イプロス / iPROS**                | https://ipros.tayori.com/q/ipros-entry/detail/1335986/ | Free basic exhibition; publicly displays required address/postal code, telephone and a map                                                                | **HOLD — user restriction:** do not register while public-address exposure is disallowed                                                                                                           |
| **WEBシステム開発会社データベース** | https://grip-space.co.jp/websys-db/                    | Offers free listings and directs visitors to company websites                                                                                             | **P1 first candidate**: request a company-only registration with no personal identity/address or mandatory public pricing; require reply about fields and publication review before supplying data |
| **発注ナビ**                        | https://hnavi.co.jp/                                   | Qualified Japanese IT procurement channel                                                                                                                 | **Evaluate vendor pricing and applicant requirements**; its “free” proposition is to clients requesting quotes, not evidence of free vendor inclusion                                              |
| **システム幹事**                    | https://system-kanji.com/                              | Japanese system-development buyer audience                                                                                                                | **Evaluate vendor pricing and personal-information requirements**; free buyer consultations do not establish free vendor listing                                                                   |

Other sites such as 比較ビズ and PRONI may charge providers: never treat an offer of free quotes to buyers as free company registration.

## 4. International presence — priority after Japanese correction

| Platform      | Official link                       | Conditions and privacy note                                                                                                                                                                                                                         |
| ------------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Clutch**    | https://clutch.co/get-listed        | Free Basic listing, but Basic does **not** include a website link from directory pages. Profile setup asks for employee count, minimum project size, average hourly rate, locations and contact information; do not guess. Dec 14 evaluation below. |
| **GoodFirms** | https://www.goodfirms.co/get-listed | Free listing subject to 4-step research verification. Official pages checked Dec 14 do not publish a mandatory-field list; service categories cannot be edited later. **Do not submit** without owner-approved field values. Dec 14 evaluation below. |

### Dec 14 EXT-06 evaluation — Clutch and GoodFirms (Muse daily run)

Claim: EXT-06 evaluation only, branch `docs/specdest-ext06-eval-20261214`
based on main `920457c`. Official public pages only; no account creation,
submission, contact, or data supplied to either operator. The other daily
bot's Dec 14 EXT-01 Qiita package (`docs/specdest-qiita-prep-20261214`,
`f73ceca`, inbox zero qualified through Dec 14 07:00:01 JST) is untouched.

- **Clutch** ([get-listed](https://clutch.co/get-listed),
  [help](https://help.clutch.co/en/knowledge/get-listed-on-clutch),
  checked 2026-12-14): Basic is free and includes basic company
  information, basic analytics and limited case studies, but explicitly
  **no link to your website from directory pages**, no verification, and
  no placement above non-verified providers. The directory website link
  is a Verified feature at **$499/year** — a paid decision, not a free
  backlink. Profile setup requires sign-in (LinkedIn, Google, or company
  email) and asks for company name, tagline, **number of employees,
  minimum project size, average hourly rate**, website URL, location(s),
  contact information, overview and service focus; submitted profiles go
  to Clutch review before publishing.
- **GoodFirms** ([get-listed](https://www.goodfirms.co/get-listed),
  [help](https://help.goodfirms.co/how-can-my-business-get-listed-on-goodfirms/),
  checked 2026-12-14): free listing with 4-step research verification,
  public profile with portfolio/case studies/verified reviews, and
  Leader Matrix ranking; PRO/sponsor tiers are paid. The official pages
  checked do **not** publish which profile fields are mandatory, and the
  help article warns service categories **cannot be edited later**, so
  the exact public disclosure (address, employee count, hourly rate)
  cannot be confirmed before creating an account and starting the form.
  This supersedes the earlier note here that official help lists those
  fields as required — that list was not found on the official pages
  checked Dec 14.
- A site search for an existing Specdest profile on either directory
  returned no results on 2026-12-14; that is not proof no unclaimed
  profile exists, so check again before any future submission.
- **Decision: hold both, below EXT-01/EXT-02.** Neither is a
  company-only, no-commercial-disclosure route: Clutch Basic publishes
  employee/pricing/location fields for no directory website link, and
  GoodFirms' mandatory disclosures are unpublished and category choices
  are irreversible. Revisit only if the owner approves exact public
  values or ranges for employee count, hourly rate, minimum project size
  and location/contact, plus the account and (for Clutch Verified) the
  $499/year spend. Qiita Organization and Zenn Publication remain the
  eligible-in-principle channels, gated on authorized company accounts.

## 5. Approved-to-draft company-only profile (no personal identity data)

**Company**: Specdest株式会社 (Specdest)

**Website**: https://specdest.com

**General contact mailbox**: info@specdest.com

**JP short bio:**
> Specdest株式会社は、業務システム開発、AI導入支援、業務自動化、Webシステム開発、PoC・技術検証を支援する技術会社です。課題整理から技術選定、設計・開発、運用後の改善まで、事業や現場の状況に応じた支援を行います。

**EN short bio:**
> Specdest is a Japan-based technology company supporting business system development, AI adoption, workflow automation, web platforms, and technical proof-of-concept projects. We help clients define problems, evaluate options, build systems, and improve them after launch.

**Service focus**: custom business software; AI adoption and PoC; workflow automation; web platforms; ongoing product development.

**Safe examples**: /cases/medical-shift-management, /cases/workflow-platform, /cases/ai-chatbot. Leave all client names omitted.

**Intentionally not supplied**: a CEO name, personal address, individual phone/email, full street address, pricing, employee count, average contract size, client logos, testimonials and private project metrics.

## 6. Submission and correction status

As of this review, **zero new external profiles submitted, claimed, or verified live**. The company-safe copy above is ready for eligible providers. Some platform onboarding requires authenticated login and mandatory personal/address/price information; do not bypass these gates. A third-party removal or correction request is *not completed* until the platform confirms the change and the public profile is rechecked.

Comparison-site correction remains user-owned. The 2026-11-19 shared operator response to the 2026-11-17 request states that paid service was cancelled on 2023-06-30 but a free listing plan remained; the operator says login/email functionality was stopped and Google/Yahoo/internal search exclusion configured. The response does not confirm deleting the public URL. No reply or repeat contact is needed; search deindexing remains unverified. Do not submit identity information to other providers or create unverifiable listings.


## 7. November 7 platform requirement check and actionable outreach packet

The following are facts checked against providers' own current materials, not assumed from their homepages:

- J-GoodTech application: [official registration](https://jgoodtech.smrj.go.jp/system/corporations/register), [official eligibility FAQ](https://jgoodtech.smrj.go.jp/pub/ja/faq/). The official application guidelines enumerate corporate identity, representative name, address and named primary contact. Some fields may remain review-only, but **submission itself would disclose identity data**. Do not apply under the present privacy restrictions.
- iPROS: [July 2026 registration FAQ](https://ipros.tayori.com/q/ipros-entry/detail/1335986/) requires physical address and postcode in **published** company information (including map link), not merely internal verification. Do not apply unless the user explicitly approves a business address being published.
- WEBシステム開発会社データベース: [official directory](https://grip-space.co.jp/websys-db/) offers free listings and a website click-through. Application contact/form field restrictions and operator quality have **not** been verified. Ask first whether a company-only listing is accepted and whether address/individual names are displayed; do not submit company data without those answers.
- [AIコモンズ](https://aicommons.jp/): Japanese AI/system-development matching site advertises free provider registration, but charges providers **¥30,000 plus tax per agreed commercial meeting**. Not a free lead-generation program; hold pending explicit paid lead-budget approval.

### Preflight inquiry — Japanese system-development directory

**Channel:** the operator's published free-listing contact form for https://grip-space.co.jp/websys-db/ (no automated submission or personal data sent).

**Subject:** 企業掲載の必須項目・公開範囲の確認（Specdest株式会社）

**Message:**

> WEBシステム開発会社データベース運営ご担当者様
>
> Specdest株式会社（https://specdest.com）の企業掲載を検討しています。弊社では業務システム開発、AI導入支援、Webシステム開発などを行っています。
>
> 企業名、公式サイト、会社共通メールアドレス、サービス紹介のみでの登録は可能でしょうか。代表者氏名・担当者個人名・住所・個人電話番号・料金等の入力は必須でしょうか。特にどの項目が公開され、掲載前に内容の確認・非公開設定・取り下げができるかをご教示ください。
>
> 条件を確認後、掲載文面をお送りします。
>
> Specdest株式会社 / info@specdest.com

**Status:** drafted; **not sent**. Provider application may require authenticated browser access or an outbound email integration, neither established for this account. No claimed submission, backlink or publication.

### Ready-to-paste provider fields (company-only)

| Field          | Value                                                                                                                                                                                                                                        |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 企業名         | Specdest株式会社                                                                                                                                                                                                                             |
| URL            | https://specdest.com                                                                                                                                                                                                                         |
| 連絡先         | info@specdest.com                                                                                                                                                                                                                            |
| キャッチコピー | 技術を目的にせず、事業と業務の課題を解決する。                                                                                                                                                                                               |
| 得意分野       | 業務システム開発 / AI導入支援・PoC / 業務自動化 / Webシステム開発                                                                                                                                                                            |
| 会社紹介       | Specdest株式会社は、企業の業務課題や技術的な不確実性に向き合い、要件整理・技術選定・PoCからシステムの設計・開発・継続改善までを支援する日本の技術会社です。業務システム、生成AI導入、業務自動化、Webプラットフォームを主な領域としています。 |
| 事例URL        | https://specdest.com/cases/medical-shift-management ; https://specdest.com/cases/ai-chatbot                                                                                                                                                  |

**Do not fill** any other fields with inferred representative name, street address, number of staff, revenue, contract minimum, hourly rate or private client data. A provider requesting any of those details is **on hold**, not submitted.


## 8. 2026-11-07 outreach execution — confirmed status

- **Risk discovered:** the candidate WEBシステム開発会社データベース publishes a representative name and street address on at least one current company detail page (example: https://grip-space.co.jp/websys-db/company/4922096). The directory states it gathers corporate registry information. Therefore **do not submit or claim Specdest** unless the operator explicitly confirms the company listing can suppress the representative name and full address and prevent auto-enrichment. Existing preflight inquiry in §7 remains **unsent**.
- **Sending capability check:** the repo is not registered with the controller's host-browser project gateway (`./controller browser doctor specdest` returned `repository not registered`). A connected outbound company email sender was not available. Do not bypass this by posting unauthenticated form requests or using another company's login. No inquiry, registration or external listing has been submitted.
- **Completed company-only external presence improvement:** the public GitHub repo `https://github.com/specdest-org/specdest-lp` now contains a Japanese business/service description and its `homepage` points to `https://specdest.com`. Updated and read back through the GitHub API on 2026-11-07. No representative name, address, phone number, or private client information was transmitted by this change.
- **Next permissible action:** find a directory whose terms and verified public result **exclude** personal/representative data; submit only its minimal corporate profile using an authorized sender. Otherwise request a provider's written suppression guarantees first, via a company-controlled communication channel.


## 9. November 7 continuation — Japan-first profiles with optional public address

**Best options:** a company technical-publication presence (credible technical content, rather than generic SEO directory links). Provider-owned instructions and field requirements checked on 2026-11-07:

| Platform                            | Official instructions                                 | Public-private data rule                                                                                                                                                                                                                          | Status / requirements                                                                                                                                                                                          |
| ----------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Qiita Organization**              | https://help.qiita.com/ja/articles/qiita-org-create   | Public address and public email **optional**. Operator-contact email **nonpublic**. Requires public organization name, icon/banner and description; **2 Qiita users (applicant + at least 1 invited member)**, confirmed login/email and approval | **Eligible in principle** without a public representative name/address; application cannot be sent without two authorized member accounts. Do not create personal/staff identities or invite unrelated people. |
| **Zenn Publication Free**           | https://zenn.dev/zenn/articles/how-to-use-publication | Public organization name, description, links, artwork. No mandatory public address/CEO in published instructions. Account-owned author profiles may appear alongside articles                                                                     | **Eligible in principle** with a company-controlled account and moderation approval. Application not submitted; don't impersonate an employee or create an unapproved account.                                 |
| **GitHub Organization**             | https://github.com/specdest-org                       | Public organization description and homepage can be set without public representative or address                                                                                                                                                  | **DONE 2026-11-07:** updated description (Japanese service keywords) and official homepage `https://specdest.com` using authenticated GitHub API and verified readback; no personal information added.         |
| **WEBシステム開発会社データベース** | https://grip-space.co.jp/websys-db/                   | Uses public registry sources and displays representative and full street address in example profiles                                                                                                                                              | **HOLD**; conflicts with no-public-personal-identity rule, regardless of free listing status.                                                                                                                  |

**Qiita short organization bio (under 200 Japanese characters):**

> Specdest株式会社は、業務システム開発、AI導入支援、業務自動化、Web・プロダクト開発、PoC・技術検証を支援する技術会社です。課題整理から技術選定、設計・実装、運用後の改善まで、事業の現場に合う方法を選び、形にします。

**Zenn publication title:** Specdest Tech

**Zenn publication description:** Specdest株式会社の技術ノート。業務システム開発、AI導入支援、PoC、業務自動化、Web開発での設計・技術選定・実装の考え方を、機密情報を除いて共有します。

**First planned posts:** practical, original engineering stories based only on public/proprietary-owned know-how, without client names, confidential architectures, customer screenshots or personal authorship masquerading as an employee. Candidates: (1) business-system requirements before choosing technology, (2) production readiness checks for AI PoC, (3) safely migrating spreadsheet workflows into maintainable systems. Do not automatically duplicate full specdest.com articles or mass-post backlinks.

**Browser check:** existing Controller/Devkit route was inspected (`./controller browser doctor specdest` and `specdest-company`); the gateway returned `repository not registered`. The site repository has no registered project identity for Devkit browser automation. Browser tool through an unrelated registered project would violate project ownership. No alternate browser/Playwright was used or added; registering new host commands/projects requires explicit user approval under controller `agents.md`. Public provider policies were reviewed using ordinary read-only web retrieval.

**Actual external submissions:** 0 new Qiita, Zenn or directory applications. Their authorization/member prerequisites have not been met. GitHub organization profile updated and verified; no personal data or client identifiers supplied. GitHub descriptions are company facts, not a guarantee of ranking improvements.


## 10. 2026-12-13 EXT-07 evaluation — 発注ナビ and システム幹事 (Muse daily run)

Claim: EXT-07 evaluation only, branch `docs/specdest-ext07-eval-20261213`
based on main `920457c`. Public official pages only; no contact, account
creation, submission, or data supplied to either operator. The other daily
bot's Dec 13 EXT-04/EXT-08 LINE evidence branch
(`docs/specdest-line-proof-20261213`, `33ae4d7`) is untouched.

- **発注ナビ** (https://hnavi.co.jp/): buyer-side matching is free,
  including after a contract, and introduced companies pass third-party
  credit / business-continuity checks. The site has a vendor-facing
  掲載のご案内 (development-company / SaaS-vendor) entry and a member
  （加盟社） login, so vendor participation is a membership channel, not a
  free public directory listing. No public vendor price, required-field
  list, or public-profile field controls were found on the official pages
  checked 2026-12-13. **Hold:** do not treat buyer-side "free" as free
  vendor inclusion; vendor terms would need an owner-approved inquiry,
  and any fee is a paid lead-program decision.
- **システム幹事** (https://system-kanji.com/): buyer consultations and
  introductions are free; introduced companies are described as screened
  （審査済み）. No public vendor-recruitment page, vendor price, or
  required-field list was found on the official site or in site search
  on 2026-12-13. **Hold:** same as above — terms are not public, so the
  next step would be an owner-approved inquiry, not a submission.
- Neither evaluation found a company-only, no-personal-data public
  listing route. EXT-07 therefore has no remaining unevaluated candidate
  from §3: J-GoodTech / iPROS / WEBシステム開発会社データベース are
  privacy holds, AIコモンズ is a paid-meeting hold, and these two are
  non-public vendor terms. Qiita Organization and Zenn Publication (§9)
  remain the eligible-in-principle channels, gated on authorized
  company accounts and publication approval (EXT-01 to EXT-03).

## Status ownership

All future progress updates (including Qiita/Zenn account setup, new listings, and dated GSC comparisons) go to [`seo-status-and-todo.md`](seo-status-and-todo.md). Keep the source research here without repeatedly appending ambiguous “next action” claims. Workstream is resumed manually as needed, not continuously monitored.
