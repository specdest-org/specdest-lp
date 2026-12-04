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
console.log('Verified Article update dates: ' + dated + ' matched, ' + undated + ' correctly omitted.');
