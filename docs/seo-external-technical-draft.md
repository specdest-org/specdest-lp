# External technical publication — draft, not published

Candidate: Zenn company-controlled author account (or approved Qiita organization). This is an original engineering note derived from the small, reproducible synthetic experiment in `docs/examples/manual-search-baseline.mjs`. Do not imply an actual client, completed RAG system, benchmark accuracy or production deployment. Before publication, confirm author ownership and approval, include the complete runnable example or an approved public source link, and preserve the limitations. No account creation or submission has occurred.

---

## 社内マニュアル検索をRAGにする前に、権限と回答不能をテストする

社内文書に生成AIを接続する前に、検索結果が利用者に見せてよい文書だけになっているかを確かめます。検索の精度と、情報を出してよいかという判断は別の問題です。

### 最小の検証

架空の経費精算・休暇申請・給与台帳マニュアルを用意しました。経費精算には新旧2版を持たせ、給与台帳は人事担当者だけが閲覧できる設定です。実データ、顧客資料、外部APIは使用していません。

検索処理は、現在有効な文書と認証済み利用者の権限で絞ってから、キーワードに一致する文書を探します。一意に絞れた場合だけ原文と文書IDを返します。該当なし、複数文書に一致する場合、権限がない場合は回答を控えます。

```js
const visible = documents.filter(d => d.current && d.roles.includes(role));
const matches = visible.filter(d => d.phrases.some(p => question.includes(p)));
if (matches.length !== 1) return { status: 'abstain' };
return { status: 'answer', source: matches[0].id, text: matches[0].text };
```

ここでの role は質問文ではなく、信頼できるサーバー側の認証情報から取得する前提です。試験コードでは架空のロールを直接渡しています。

### 検証結果

Node.js の組み込みテストで、最新版、別の表現、休暇申請、権限外、人事担当者、該当なし、曖昧な質問、不明な権限、質問文による権限のなりすましの9ケースを実行しました。期待した回答・文書IDまたは回答保留と一致したのは9件です。

```bash
node --test docs/examples/manual-search-baseline.mjs
```

これは固定した架空ケースに対するルールベース検索のテスト結果であり、生成AIの精度や本番環境での安全性を示すものではありません。キーワードが一致しない自然な言い換え、複数の資料を統合する質問、文書の変更、実際の認証連携は未検証です。

### RAGへ進む条件

次に、権限で絞った検索結果だけを生成モデルへ渡し、回答が引用元に支持されるか、根拠がない質問に回答を控えられるかを追加検証します。生成モデルに権限判断を任せず、文書の検索前にアクセス制御を実施することが重要です。

まず検索だけで解ける業務を区別することで、生成AIが必要な範囲と評価項目を具体化できます。

参考：Specdestの[社内マニュアル整理・検索ガイド](https://specdest.com/insights/internal-manual-search-guide)
