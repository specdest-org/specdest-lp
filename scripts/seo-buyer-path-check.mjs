import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const dist = process.argv[2] ?? 'dist';
const service = '/services/ai-automation-development';
const guides = ['/insights/internal-manual-search-guide', '/insights/email-pdf-to-excel-automation'];

async function mainLinks(route) {
  const html = await readFile(join(dist, route.slice(1), 'index.html'), 'utf8');
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  assert.ok(main, route + ' missing rendered main content');
  return new Set(Array.from(main.matchAll(/<a\b[^>]*\shref="([^"]+)"/gi), ([, href]) => href));
}

const serviceLinks = await mainLinks(service);
for (const guide of guides) {
  assert.ok(serviceLinks.has(guide), service + ' missing contextual link to ' + guide);
  assert.ok((await mainLinks(guide)).has('/contact'), guide + ' missing contextual link to Contact');
}
console.log('Verified both rendered AI service → buyer guide → Contact paths.');

const productSolution = '/solutions/product-development';
const mvpService = '/services/mvp-development';
const mvpGuide = '/insights/mvp-development-planning';
for (const [from, destinations] of [
  [productSolution, [mvpService, mvpGuide]],
  [mvpService, [mvpGuide]],
  [mvpGuide, [mvpService, '/contact']],
]) {
  const links = await mainLinks(from);
  for (const to of destinations) assert.ok(links.has(to), from + ' missing contextual link to ' + to);
}
console.log('Verified rendered Product Development → MVP service/guide → Contact paths.');

for (const [casePage, note] of [
  ['/cases/line-chat-automation', '/insights/line-intake-automation-design'],
  ['/cases/ai-chatbot', '/insights/ai-chatbot-product-integration-notes'],
]) {
  const caseLinks = await mainLinks(casePage);
  const noteLinks = await mainLinks(note);
  assert.ok(caseLinks.has(note), casePage + ' missing link to its implementation note');
  assert.ok(noteLinks.has(casePage), note + ' missing link to its published case');
  for (const [page, links] of [[casePage, caseLinks], [note, noteLinks]]) {
    assert.ok(links.has('/contact'), page + ' missing contextual link to Contact');
  }
}
console.log('Verified both rendered case → implementation note → Contact paths and their return links.');

for (const [faq, guide] of [
  ['/insights/ai-implementation-faq', '/insights/internal-manual-search-guide'],
  ['/insights/business-automation-faq', '/insights/email-pdf-to-excel-automation'],
]) {
  assert.ok((await mainLinks(faq)).has(guide), faq + ' missing link to ' + guide);
  assert.ok((await mainLinks(guide)).has('/contact'), guide + ' missing contextual link to Contact');
}
console.log('Verified both rendered FAQ → buyer guide → Contact paths.');

const contactHtml = await readFile(join(dist, 'contact/index.html'), 'utf8');
const contactMain = contactHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
assert.ok(contactMain);
const safeBrief = contactMain.indexOf('初回のご相談に、機密情報や個人情報を含む資料の原本は不要です。');
assert.ok(safeBrief >= 0 && safeBrief < contactMain.indexOf('<form'), 'safe initial consultation guidance must precede the form');
const medicalHtml = await readFile(join(dist, 'cases/medical-shift-management/index.html'), 'utf8');
const built = medicalHtml.match(/<div class="case-built-grid">([\s\S]*?)<\/div>/)?.[1];
for (const module of ['クリニック管理', '勤務・シフト管理', '支払管理']) assert.ok(built?.includes(module), 'missing published module: ' + module);
const lineHtml = await readFile(join(dist, 'cases/line-chat-automation/index.html'), 'utf8');
assert.ok(lineHtml.includes('個別の処理内容、本番稼働状況、効果の数値はこのページでは公開していません。'));
console.log('Verified safe consultation guidance and explicit public case evidence boundaries.');
