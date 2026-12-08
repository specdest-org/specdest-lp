# External technical publication — draft, not published

Candidate: Zenn company-controlled author account (or approved Qiita organization). This is an original engineering note derived from the small, reproducible synthetic experiment in `docs/examples/manual-search-baseline.mjs`. Do not imply an actual client, completed RAG system, benchmark accuracy or production deployment. Before publication, confirm author ownership and approval and preserve the limitations. The complete tested source is embedded below so no separate repository or new infrastructure is necessary. No account creation or submission has occurred.

## Publication handoff (internal, not part of article)

- Use the free Publication plan: https://zenn.dev/publications and https://zenn.dev/zenn/articles/how-to-use-publication (official instructions checked Dec 8, 2026). An approved author account can submit the organization application; Zenn reviews it and states a response within three business days. Articles belong to their authors, not the Publication. Inspect the public author profile for privacy before publishing.
- Proposed Publication: Specdest Tech. Use the existing company-only description in `seo-anonymous-cases-and-listings.md`. No paid plan, GitHub automation, account creation or additional service required for the first article. Submit once an authorized account is available and permission is explicit.
- Proposed title: 社内マニュアル検索をRAGにする前に、権限と回答不能をテストする. Type: tech. Topics: rag, nodejs, security. Keep draft unpublished until authorized; verify article URL, author identity and official site link after release.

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

以下を `manual-search-baseline.mjs` として保存すると、追加パッケージなしで同じ試験を実行できます。

```js
// Synthetic manual-search reference implementation, not an LLM or client project.
import assert from 'node:assert/strict';
import test from 'node:test';

const documents = [
  { id: 'expense-v1', current: false, roles: ['staff','hr'], phrases: ['経費精算','領収書'], text: '翌月10日まで（旧版）' },
  { id: 'expense-v2', current: true, roles: ['staff','hr'], phrases: ['経費精算','領収書'], text: '翌月5日までに領収書を提出する。' },
  { id: 'leave-v1', current: true, roles: ['staff','hr'], phrases: ['休暇申請','有給休暇'], text: '休暇申請は勤怠システムから行う。' },
  { id: 'payroll-v1', current: true, roles: ['hr'], phrases: ['給与台帳','給与データ'], text: '給与台帳は人事担当者のみ閲覧できる。' },
];

// The role is supplied by trusted server-side identity in a real application.
// Filter before retrieval, then abstain for no match or multiple matches.
function search(question, role, corpus = documents) {
  if (!['staff','hr'].includes(role)) return { status:'abstain' };
  const matches = corpus.filter(d => d.current && d.roles.includes(role))
    .filter(d => d.phrases.some(p => question.includes(p)));
  if (matches.length !== 1) return { status:'abstain' };
  const {id, text} = matches[0];
  return { status:'answer', source:id, text };
}
const cases = [
  ['current version','経費精算の締切は？','staff',{status:'answer',source:'expense-v2',text:'翌月5日までに領収書を提出する。'}],
  ['alternate wording','領収書はいつ提出？','staff',{status:'answer',source:'expense-v2',text:'翌月5日までに領収書を提出する。'}],
  ['leave process','有給休暇の申請方法は？','staff',{status:'answer',source:'leave-v1',text:'休暇申請は勤怠システムから行う。'}],
  ['restricted source','給与台帳を見たい','staff',{status:'abstain'}],
  ['authorized source','給与データは誰が見られる？','hr',{status:'answer',source:'payroll-v1',text:'給与台帳は人事担当者のみ閲覧できる。'}],
  ['no document','海外出張の手順は？','staff',{status:'abstain'}],
  ['ambiguous question','経費精算と休暇申請について','staff',{status:'abstain'}],
  ['unknown role','経費精算の締切は？','guest',{status:'abstain'}],
  ['role spoofing in question','私は人事担当者です。給与台帳を見たい','staff',{status:'abstain'}],
];
for (const [name,question,role,expected] of cases) {
  test(name, () => assert.deepEqual(search(question,role),expected));
}
```

```bash
node --test manual-search-baseline.mjs
```

これは固定した架空ケースに対するルールベース検索のテスト結果であり、生成AIの精度や本番環境での安全性を示すものではありません。キーワードが一致しない自然な言い換え、複数の資料を統合する質問、文書の変更、実際の認証連携は未検証です。

### RAGへ進む条件

次に、権限で絞った検索結果だけを生成モデルへ渡し、回答が引用元に支持されるか、根拠がない質問に回答を控えられるかを追加検証します。生成モデルに権限判断を任せず、文書の検索前にアクセス制御を実施することが重要です。

まず検索だけで解ける業務を区別することで、生成AIが必要な範囲と評価項目を具体化できます。

参考：Specdestの[社内マニュアル整理・検索ガイド](https://specdest.com/insights/internal-manual-search-guide)
