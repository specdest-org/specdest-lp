# Specdest AI-search baseline

## 1. Direct baseline (2026-12-04 JST)
Guest sessions, Japanese prompts, one fresh conversation per prompt/platform. ChatGPT Web Search was selected; Gemini used its default guest experience. A mention means Specdest/スペックデスト appeared as a provider in the answer; a citation means a link to specdest.com appeared in the answer or its visible citations. Blocked attempts are excluded, not scored zero.

| ID | Buyer intent | ChatGPT Search | Gemini | Perplexity |
| --- | --- | --- | --- | --- |
| JP-01 | AI workflow automation for an SME | No mention or citation | No mention or citation | No answer; sign-in required |
| JP-02 | Move Excel order/inventory tracking to web | No mention or citation | No mention or citation | Not run after JP-01 gate |
| JP-03 | Internal manual search chatbot PoC | No mention or citation | No mention or citation | Not run after JP-01 gate |

**Result:** 0/6 mentions and 0/6 citations in completed answers. This is a directional starting sample, not a general visibility rate. No Japan location setting was verified. Do not include brand names or this conversation context in future tests.

### Exact prompts
1. 日本の中小企業が生成AIを使った業務自動化の設計・開発を外注する場合、相談先を5社挙げてください。各社が向いている案件と、根拠になる公開URLも教えてください。
2. Excelで管理している受発注・在庫業務をWebシステムに移行したいです。日本の中小企業向けの受託開発会社を5社、公開事例のURLとともに教えてください。
3. 社内マニュアルを検索できる生成AIチャットボットを小規模なPoCから始めたいです。日本で設計・開発を依頼できる会社を5社、根拠のURL付きで教えてください。

## 2. What the recommended companies make easy to cite
- JP-01: ChatGPT recommended [SAiLabs](https://corp.sai-labs.co.jp/cases/). Its anonymized cases identify the workflow, what was implemented, and operating status. Customer names are not required to provide specific evidence.
- JP-02: ChatGPT linked [東洋](https://system.toyo-group.co.jp/case), which describes an actual Excel/manual ordering workflow and its replacement. Specdest has business-system cases but should not imply a matching inventory migration without evidence.
- JP-03: ChatGPT recommended [クラスメソッド](https://classmethod.jp/cases/imv-rag/) and linked a specific internal RAG case. Specdest’s public AI Chatbot case demonstrates product AI integration, not necessarily a document-search/RAG project or measured results.
- This is a comparison of public evidence, not proof that the page characteristics caused the recommendations.

## 3. Next changes: one backlog for SEO and AI search
1. P0: Improve the existing AI chatbot and LINE automation cases. Draft buyer-facing headings (examples: 「既存プロダクトへの生成AIチャットボット組み込み」 and 「LINEを起点とした業務フローの自動化」). Lead with the problem, implemented scope and what can be verified today. Make the linked service page point to the most relevant proof. Keep client identities private; do not invent RAG, adoption, production results, costs or outcomes.
2. P1: Apply the same format to the workflow platform case. Use only the workflow/operations details supported by the source. Use a generic workflow diagram only if it reflects the actual implementation without identifying the customer.
3. P1: Reuse these assets in relevant independent channels once approved. The old 比較ビズ listing still surfaced in a public web search during the check; that does not establish its status in Google Search. Do not create a duplicate or recontact the operator; the existing listing is owner-managed.
4. Technical: live home, robots.txt, sitemap.xml and /cases returned HTTP 200; robots.txt allows all crawlers. This does not show either actual crawler activity or search index inclusion. No parallel AI-only pages or crawler changes are indicated by this baseline. See [Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

## 4. Nobilo and next measurement
- Keep SEO and AI-search results separate. Nobilo remains responsible for evidence-backed organic search diagnostics and inquiry measurement; AI mention/citation logging stays manual outside the paid MVP.
- The current Drive folder contains 20 consecutive dated exports, Nov 12 through Dec 1. This confirms report files are arriving; it does not establish valid query×page data or Nobilo detector results. This file count is below the two 28-day comparison windows if relying on those exports alone. Do not infer recommendations, zero demand, or a fresh search ranking.
- After the proof changes go live, rerun JP-01–03 in fresh sessions and record date, engine, web-grounding mode, locale, mentioned company, exact linked source, and blocker separately. Use matched 28-day GSC/GA4 periods for SEO. For a larger baseline, add intent variants before making platform-level or product claims.

## 5. Draft case-page openings (not deployed)
Only rephrases facts already published. Keep the existing URLs and link each to the relevant service page.

**/cases/ai-chatbot — 既存Webプロダクトへの生成AIチャットボット組み込み**
> Webプロダクトを運営するスタートアップ向けに、既存機能と連携する生成AIチャットボットの開発を支援しました。クライアント側のエンジニアと連携し、AIに渡す文脈、既存機能との接続、回答の見せ方を、利用者が触れる一つの機能として設計しました。

**/cases/line-chat-automation — LINEのやり取りと後続業務をつなぐ自動化**
> LINEで受け付けた内容を後続のシステム処理へつなぐ仕組みを構築しました。利用者は従来どおりLINEを使い、確認・転記・処理に伴うバックオフィスの手作業を減らすことを目指した設計です。

If available, add one approved item of evidence per case: an anonymized workflow diagram, a redacted screenshot approved for release, or a verified before/after. No metrics are assumed.
