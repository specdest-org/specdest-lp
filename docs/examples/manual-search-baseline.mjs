// Synthetic manual-search reference implementation, not an LLM or client project.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';

const documents = [
  { id: 'expense-v1', current: false, roles: ['staff','hr'], phrases: ['経費精算','領収書'], text: '翌月10日まで（旧版）' },
  { id: 'expense-v2', current: true, roles: ['staff','hr'], phrases: ['経費精算','領収書'], text: '翌月5日までに領収書を提出する。', citation: '経費精算マニュアル 第2版 §3「提出期限」' },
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

const dist = process.argv[2];
if (dist) {
  test('rendered guide shows the verified fictional examples', async () => {
    const html = await readFile(join(dist, 'insights/internal-manual-search-guide/index.html'), 'utf8');
    const sample = html.match(/<h2>動作例：架空の社内マニュアル検索<\/h2>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(sample, 'fictional sample must appear in the prerendered article');

    const expenseQuestion = '経費精算の締切は？';
    const expense = search(expenseQuestion, 'staff');
    const source = documents.find(({ id }) => id === expense.source);
    assert.equal(expense.source, 'expense-v2');
    assert.equal(source?.citation, '経費精算マニュアル 第2版 §3「提出期限」');
    const noAnswer = '閲覧できる現行文書では確認できません。担当窓口にご確認ください。';
    const unavailableQuestion = '海外出張の手順は？';
    const restrictedQuestion = '給与台帳を見たい';
    assert.deepEqual(search(unavailableQuestion, 'staff'), { status: 'abstain' });
    assert.deepEqual(search(restrictedQuestion, 'staff'), { status: 'abstain' });

    const lines = Array.from(sample.matchAll(/<li>([^<]+)<\/li>/g), ([, text]) => text);
    assert.deepEqual(lines, [
      `現行版｜「${expenseQuestion}」→ ${expense.text}出典：${source.citation}。`,
      `記載なし｜「${unavailableQuestion}」→ ${noAnswer}`,
      `閲覧範囲｜一般社員「${restrictedQuestion}」→ ${noAnswer}`,
    ]);
  });
}
