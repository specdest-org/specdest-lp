import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const origin = 'https://specdest.com';
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const pages = new Set(Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => url));
const expectedParents = {
  cases: ['/cases', '導入事例'],
  insights: ['/insights', 'お役立ち記事'],
  solutions: ['/solutions', 'ソリューション'],
  challenges: ['/challenges', '課題から探す'],
  services: ['/solutions', 'ソリューション'],
  company: ['/company', '会社情報'],
};

for (const url of pages) {
  const pathname = new URL(url).pathname;
  const html = await readFile('dist' + (pathname === '/' ? '' : pathname) + '/index.html', 'utf8');
  const data = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(([, raw]) => JSON.parse(raw));
  const trails = data.flatMap((node) => node['@graph'] ?? [node]).filter((node) => node['@type'] === 'BreadcrumbList');
  if (pathname === '/') {
    assert.equal(trails.length, 0);
    continue;
  }
  assert.equal(trails.length, 1, pathname);
  const entries = trails[0].itemListElement;
  assert.equal(entries[0].item, origin + '/', pathname);
  assert.equal(entries.at(-1).item, url, pathname);
  for (const [index, entry] of entries.entries()) {
    assert.equal(entry.position, index + 1, pathname);
    assert.ok(typeof entry.name === 'string' && entry.name.trim(), pathname);
    assert.ok(pages.has(entry.item), entry.item);
  }
  const [, section, child] = pathname.split('/');
  if (child && expectedParents[section]) {
    const [parent, label] = expectedParents[section];
    assert.deepEqual(entries.map((e) => e.item), [origin + '/', origin + parent, url], pathname);
    assert.equal(entries[1].name, label, pathname);
    assert.notEqual(entries[1].name, entries.at(-1).name, pathname);
  }
}
console.log('Validated structured breadcrumbs across ' + pages.size + ' sitemap routes.');
