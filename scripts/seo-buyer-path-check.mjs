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
