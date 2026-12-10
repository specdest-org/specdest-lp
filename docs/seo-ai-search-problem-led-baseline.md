# Specdest AI search: problem-led buyer baseline

Measured 2026-12-04 JST. Scope: Specdest only. The problem-led observations were recorded before the resource-hub release and reflect the then-live updated cases and service answers. See §6 for the initial hub releases and subsequent measurement-relevant deployments.

## 1. Natural Japanese prompts

One fresh guest conversation per question per engine. Web Search was selected in ChatGPT, Gemini used its guest default. Japan locale was not verified. No brand name, request for suppliers, prescribed number of results, or instruction to provide citations was included. Counting is based on visible answers and links. Mention and citation are separate measures.

| ID | Exact prompt | ChatGPT Search | Gemini |
| --- | --- | --- | --- |
| SD-E01 | 毎月、取引先から届くメールやPDFの内容をExcelに転記していて時間がかかる。何から自動化したらいい？ | no mention / no link | no mention / no link |
| SD-E02 | うちみたいな小さい会社でも生成AIって役に立つ？何から始めればいいか分からない。 | no / no | no / no |
| SD-E03 | 受発注 エクセル 限界 システム化 | no / no | no / no |
| SD-E04 | 社内マニュアルがバラバラで、同じ質問が何度も来る。少ない予算で何とかできないかな？ | no / no | no / no |

Problem-led result: 0/8 mentions and 0/8 official-domain links. Keep separate from the earlier Specdest supplier-seeking sample (0/6). Do not call this an overall visibility rate or a comparison with MyCone.

## 2. What the answers contained

- Email/PDF to Excel: prioritize and separate inputs; compare ordinary rules and tools, OCR, and human review; give an implementable workflow.
- AI for a small company: lead with concrete tasks, how to choose the first one, and how to limit risk.
- Excel order processing: describe symptoms, realistic alternatives, and stages of migration. One observed answer linked to the SME Agency's order data integration material. That does not establish why it was chosen.
- Scattered manuals: start with organizing documents and a small FAQ before buying or building a chatbot. A practical guide should compare these paths, not imply RAG is always the best answer.

These are answer patterns, not observed search demand. Some answers offered advice without a vendor shortlist; for this cohort a useful source citation is as relevant as a provider recommendation.

## 3. Measurement, separately from content decisions

- Google Search Console final Web daily rows: Oct 7–Nov 3 (28 days): 14 clicks / 89 impressions; Nov 4–Dec 1 (28 days): 16 / 100. These are all ordinary Web, not an AI-only result.
- GA4, session source chatgpt.com, Nov 4–Dec 1: 2 sessions, 0 recorded key events. This is referral traffic, not answer mentions or qualified inquiries.
- Use the dedicated Search Console Generative AI report for Google AI features and Bing Webmaster Tools AI Performance for supported Bing/Copilot citations when property data is available. No property-level AI-only report was verified in this run.
- Keep the Jan 5 check independent for Specdest. In future runs track problem-led prompts and supplier-seeking prompts separately; where practical repeat changes before acting. No paid monitoring subscription is needed yet.

## 4. Asset selected from the baseline (since published)

Start with the email/PDF-to-Excel workflow. Produce a worked guide using a clearly labeled fictional input: separate predictable CSV, text PDFs and scanned PDFs; define required fields and the export format; show which rows go to manual review; demonstrate rerun handling; compare rules, OCR, and optional AI at each stage. Do not claim this exact workflow is a completed client project. Link to the real LINE integration case only for the related principle of keeping an intake channel and moving downstream work into a separate system.

Keep the AI/automation FAQ, implementation flow, and reviewable resource hub as the publishing foundation. Prioritize Specdest; the separate MyCone experiment is not a substitute.

## 5. Pre-publication measurement gate for the Specdest resource hub

1. **Baseline already available:** buyer-intent answers 0/6; problem-led answers 0/8; keep the cohorts separate. Before production release, record the exact JST timestamp, source commit, changed URL list, and page titles. No extra prompt sample is required to unlock the release.
2. **Actual Google AI visibility:** if accessible, export the dedicated Search Console Generative AI report before release, by page where possible, for the existing service/case URLs. Save the range, export date, clicks, impressions and CTR. Do not label the ordinary Search Analytics API figures as AI-only. An empty, inaccessible or unavailable dedicated report does not block release; label it unavailable or low-data as appropriate.
3. **Traffic and conversion baseline:** existing GA4 property, Nov 4–Dec 1, returned 2 sessions and 0 key events for session source chatgpt.com. For the same dates all sources combined reported 13 contact_submit events (5 counted as GA4 key events); those are event counts, not a verified count of distinct or qualified inquiries. The site sends contact_submit after a successful web form response; CTA, e-mail and phone clicks remain separate. No test inquiry was sent for this baseline. At baseline time, the separate ai_referral helper recognized ChatGPT only (see §6 for the later instrumentation change). Missing attribution does not prove no visits.
4. **After release:** verify canonical URLs, sitemap and crawlability. Rerun the fixed panel as planned; record dates, locale/mode, mentions, official-domain links and whether an answer was unavailable. Compare GA4 and platform metrics over equivalent windows after enough post-release data has finalized. Brand recommendations, source citations, referred visits, and qualified inquiries are different outcomes.
5. **Avoid extra dependencies:** do not wait for a paid tracker, a Bing registration or a big sample before publishing. Bing AI Performance is a useful additional signal if already available. Do not change Nobilo's MVP.

## 6. Publication annotation

- 2026-12-04 13:01:12 JST: Firebase production deployment completed and site verification began. Deployed source commit `fd05f483373b5ba92df8b5a8e42ebcafb4d678a2`.
- Verified HTTP 200, expected canonical, article content, hub links and sitemap entries: `/insights`, `/insights/ai-implementation-faq`, `/insights/business-automation-faq`, `/insights/ai-automation-implementation-flow`, `/insights/line-intake-automation-design`. All 54 site pages passed the build SEO audit.
- 2026-12-04 around 17:15 JST: 11 more guides shipped from `3ffff1b`, including the email/PDF workflow, internal manuals guide and PoC scorecard. Confirmed 65 live routes.
- 2026-12-05 21:45:54 JST: the approved combined rollout (`203b853`, Firebase `39f7fd18f25fecb5`) deployed the five-source AI referral classification and tagged landing-page fix. The separate 21:54:24 JST rollout (`7e6b197`, Firebase `7c53ec23c5e3e32f`) added article dates. The latter was still live at the Dec 6 06:00 JST check. The two AI service-to-guide links were unpublished at that check and shipped on Dec 6.
- The pre-release dedicated Google AI report could not be exported: the available Search Analytics connector provides ordinary Web data, and the Search Console browser redirected to its sign-in entry page. Keep this metric unavailable, not zero. Use the documented prompt panel and referrals as independent baselines.

## 7. Referral measurement comparability

The Nov 4–Dec 1 figure is a historical ChatGPT session-source baseline, not a count of all AI referrals. The separate `ai_referral` event was extended in the Dec 5 21:45:54 JST release; do not compare totals across this instrumentation boundary. For provider trends, use equivalent post-release windows once the data finalizes. Keep the Jan 5 citation panel separate. Local Chromium confirmed event queuing with external requests blocked; production GA4 ingestion and reporting are not verified. Record the two Dec 6 content releases separately; exclude the known Dec 6 QA delivery from qualified inquiries, without subtracting unverified GA4 events.

## 8. Exact supplier-seeking prompts for the Jan 5 comparison

Copied verbatim from the original Dec 4 baseline. These are a distinct cohort from SD-E01–04. Original result: 0/6 mentions and 0/6 official-domain citations in completed ChatGPT Search and Gemini guest answers. Perplexity required sign-in and was not scored.

- **JP-01:** 日本の中小企業が生成AIを使った業務自動化の設計・開発を外注する場合、相談先を5社挙げてください。各社が向いている案件と、根拠になる公開URLも教えてください。
- **JP-02:** Excelで管理している受発注・在庫業務をWebシステムに移行したいです。日本の中小企業向けの受託開発会社を5社、公開事例のURLとともに教えてください。
- **JP-03:** 社内マニュアルを検索できる生成AIチャットボットを小規模なPoCから始めたいです。日本で設計・開発を依頼できる会社を5社、根拠のURL付きで教えてください。

Use one fresh conversation per prompt per engine. Log the exact date/time, mode and known locale; record a brand mention, official-domain citation URL or unavailable run separately. Repeat a positive observation once and report the repeat separately, not as an extra denominator. If the scheduled SD-E01 and SD-E04 subset is run, compare only those four original engine answers (0/4), not the full problem-led 0/8. Do not substitute MyCone prompts or web search snippets.

### Dec 5 16:00 JST: live pages to watch for the matched problem subset

- SD-E01: `/insights/email-pdf-to-excel-automation`; the live response has an opening section on defining Excel output columns and sections on input types and exception handling.
- SD-E04: `/insights/internal-manual-search-guide`; the live response covers collecting question/official-answer pairs and comparing FAQ, existing search, and generative AI in that order.
- Both URLs returned 200 with self-canonicals, body headings in the original HTML, and a link from `/insights`. These are plausible candidate citations, not evidence of index inclusion, retrieval or a citation. Score any visible official-domain citation and record its exact URL, even if it is different. No prompt run or change to the original denominator.

### Dec 5 19:00 JST: tagged landing measurement
The then-local candidate retained the recognized `utm_source=chatgpt.com` in the page-view location, even without a browser referrer; it separately queues the AI referral event once. This avoids losing the known tag in the site's own payload. It does not establish GA4 session attribution, historic undercounting, or receipt in production. Unknown dotted source values and arbitrary query keys remain excluded. The fix shipped at the first Dec 5 release in §6; no post-release GA4 ingestion has been confirmed.

- Dec 6, 09:05:52 JST: published the approved AI service links to both buyer guides and the Contact duplicate-submit fix from `fd80488` (Firebase `9331cdfbe5e8003a`; previous `7c53ec23c5e3e32f`). Live smoke passed 65 URLs, 37 assets, six redirects and two 404s. Four targeted pages and both bundles matched the tested build byte-for-byte. The form behavior was verified separately with the backend mocked; no test inquiry or sitemap submission. Annotate this release separately in the Jan 7 comparison. This is a release check, not evidence of discovery, ranking, or inquiry growth.

### Dec 6 16:00 JST: GA4 referral breakdown availability
For the single GA4 report date Dec 5 (property reporting date; time zone not verified in this check), property 535665181 returned 9 page views, 1 CTA click, 1 Contact view and 1 contact-submit event in the ordinary event-name report. It did not return an ai_referral row. The read-only reports using customEvent:referral_source and customEvent:attribution_method failed with INVALID_ARGUMENT both together and separately. This establishes that this query route cannot currently report those parameters; it does not establish the cause, missing data, or no AI visitors. The user's known test and the GA4 event cannot be matched from this report. Use session-source trends and the matched citation panel independently; do not count any of these events as qualified inbox leads.

### Dec 6 17:00 JST: session-source fallback
The ordinary GA4 sessionSource × sessionMedium report for report date Dec 5 returned one row: (direct) / (none), 5 sessions, 1 engaged. The standard report works, but no AI-tagged source was reported on this date; unattributed visits cannot be classified, and this date spans the instrumentation rollout. Do not use it as a post-rollout performance baseline. Prefer matched complete report-date windows and keep the Jan 5 citation panel and verified inbox inquiries separate. Firebase still reports release `9331cdfbe5e8003a`; the AI service, both guides and Contact each returned HTTP 200. No new article or analytics change was warranted by this small sample; no deployment.

- Dec 6, 20:09 JST: approved buyer-path Hosting release `65f5def8cea4b947`
  from `6feec76` clarified first-consultation details on the two AI guides,
  linked the PDF guide to its service, and connected the existing MVP path.
  No analytics, Contact form, case evidence, URL, or submission changed.
  Mark separately from the morning release in the Jan 5/7 comparisons.

### Dec 7 03:00 JST: January comparison, discovery and answer evidence

- SEO's 02:30 JST URL Inspection found the internal-manual guide submitted
  and indexed at its exact canonical (Google crawl Dec 6 21:40:51 JST).
  The email/PDF-to-Excel guide was unknown to Google at that check. Both
  still returned 200 at 03:00 JST, with readable headings and links in the
  main content to AI Development and Contact. The manual guide also links
  to the PoC scorecard; the Excel guide links to the verified LINE case,
  which is related evidence, not a claim of an identical client project.
- On Jan 5, keep these URLs as expected candidates only. If either appears,
  record the exact cited URL and distinguish a guide citation from a
  recommendation of Specdest as an implementer. If neither appears, log
  that separately from the latest available index status. Google's Web
  index does not establish retrieval or citations by either panel engine.
  No changes to prompts, denominators, referral rules or the inquiry count.
- Prioritize release review of the tested FAQ links and Contact note over
  adding another article or repeating the prompt panel. Documentation only;
  no site, tracker, mail, or production changes.

### Dec 7 07:00 JST: optional symptom-first follow-up, not Jan 5's matched panel

Three live assets matched the approved release: the PDF/Excel guide, manual
search guide, and PoC scorecard. Use the problems they address to test wording
a buyer might use before learning terms like OCR, RAG or PoC. These are
draft probes, not evidence of search volume. Do not add them to the Jan 5
automation or compare them against the matched scores.

| Probe | Search-style wording | What a useful answer should clarify |
| --- | --- | --- |
| X-01 | PDFの注文書を毎日Excelに打ち直すの、なんとかならない？ 今のExcelは変えたくない。 | How to keep Excel, sort text and scan inputs, and review exceptions. |
| X-02 | 社内ルールをどこに書いたか毎回わからない。同じ質問がまた来た。何から直せばいい？ | When a small FAQ or better search is enough, before buying AI. |
| X-03 | AI入れてって言われたけど、何を試せば役に立つかも分からない。外に相談するなら何を用意する？ | A small trial, a baseline and a safe first brief without client files. |

Use fresh answers if a later exploratory session is warranted. Note if the
answer gives usable advice, names a provider or cites a useful source; record
the exact domain and page separately. No run, article, production change,
schedule edit, inbox read or change to the fixed comparison.

## Dec 8 post-release matched check (12:28 JST)

One new guest chat per original Japanese prompt per engine: ChatGPT with
Web Search selected, Gemini on its guest default (Auto). Locale not
verified; mode and wording match the Dec 4 baseline. All 14 completed.
Scored brand mentions and visible official-domain citations separately,
not sources that might have been retrieved behind the scenes.

| Cohort | Dec 4 mentions / citations | Dec 8 mentions / citations |
| --- | --- | --- |
| Supplier-seeking JP-01 to JP-03 | 0/6 and 0/6 | 0/6 and 0/6 |
| Problem-led SD-E01 to SD-E04 | 0/8 and 0/8 | 0/8 and 0/8 |

Every prompt was negative on both measures in both engines. Supplier-seeking
JP-03 independently named FLY and スグレル in both answers; the problem-led
manual-search answers gave steps but no visible citation. Prioritize publicly
verifiable implementation evidence that matches a buyer problem; do not use
the existing AI chatbot case as proof of internal document-search work.
This small sample shows no detected lift, not an overall market visibility
rate, traffic estimate, causal result, or lead count. The Jan 5 comparison
and Jan 7 search/inbox review remain unchanged. No site or production changes.
