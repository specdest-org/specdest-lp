import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const paths = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => new URL(url).pathname)
  .filter((path) => path.startsWith('/insights/'));
let dated = 0;
let undated = 0;

for (const path of paths) {
  const html = await readFile('dist' + path + '/index.html', 'utf8');
  const nodes = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(([, raw]) => JSON.parse(raw)).flatMap((node) => node['@graph'] ?? [node]);
  const articles = nodes.filter((node) => node['@type'] === 'Article');
  assert.equal(articles.length, 1, path);
  const [article] = articles;
  const companies = nodes.filter((node) => node['@type'] === 'Organization');
  assert.equal(companies.length, 1, path + ' organization count');
  assert.equal(article.publisher?.['@id'], companies[0]['@id'], path + ' publisher reference');
  assert.equal(companies[0].name, 'Specdest株式会社', path + ' publisher name');
  assert.equal(article.inLanguage, html.match(/<html lang="([^"]+)"/)?.[1], path + ' article language');
  assert.match(html, /発行：<a[^>]*href="\/company\/profile"[^>]*>Specdest株式会社<\/a>/, path + ' visible publisher');
  const time = html.match(/<time datetime="(\d{4}-\d{2}-\d{2})">/i)?.[1];
  if (time) {
    dated++;
    assert.equal(articles[0].dateModified, time, path);
    assert.equal(new Date(time + 'T00:00:00Z').toISOString().slice(0, 10), time, path);
  } else {
    undated++;
    assert.equal(articles[0].dateModified, undefined, path);
  }
  assert.equal(articles[0].datePublished, undefined, path);
}
assert.ok(dated > 0 && undated > 0, 'non-vacuous date coverage');
console.log('Verified Article publisher and language on ' + paths.length + ' guides.');
console.log('Verified Article update dates: ' + dated + ' matched, ' + undated + ' correctly omitted.');
