import assert from 'node:assert/strict';

const origin = 'http://127.0.0.1:5000';
const request = (path) => fetch(new URL(path, origin), {
  redirect: 'manual',
  signal: AbortSignal.timeout(10_000),
});

const sitemap = await request('/sitemap.xml');
assert.equal(sitemap.status, 200, 'sitemap');
const xml = await sitemap.text();
const routes = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), ([, url]) => new URL(url).pathname);
assert.ok(routes.includes('/') && routes.includes('/contact'), 'sitemap public routes');
const assets = new Set();
for (const route of routes) {
  const response = await request(route);
  assert.equal(response.status, 200, route);
  assert.doesNotMatch(response.headers.get('x-robots-tag') ?? '', /(?:^|[\s,:])(?:noindex|none)(?:$|[\s,])/i, route);
  const html = await response.text();
  for (const [tag] of html.matchAll(/<(?:img|source|link|script)\b[^>]*>/gi)) {
    const paths = [...tag.matchAll(/\s(?:src|href)="([^"]+)"/gi)].map(([, path]) => path);
    for (const [, srcset] of tag.matchAll(/\ssrcset="([^"]+)"/gi)) {
      paths.push(...srcset.split(',').map((entry) => entry.trim().split(/\s+/)[0]));
    }
    for (const path of paths) if (/^\/(?:images|assets)\//.test(path)) assets.add(path);
  }
}

assert.ok(assets.size > 0, 'sitemap HTML should reference first-party assets');
for (const path of assets) {
  const response = await fetch(new URL(path, origin), {
    method: 'HEAD',
    redirect: 'manual',
    signal: AbortSignal.timeout(10_000),
  });
  assert.equal(response.status, 200, 'asset ' + path);
  const type = response.headers.get('content-type') ?? '';
  if (path.startsWith('/images/')) assert.match(type, /^image\//i, 'asset MIME ' + path);
  else if (/\.js(?:[?#]|$)/i.test(path)) assert.match(type, /^(?:text|application)\/(?:x-)?javascript\b/i, 'asset MIME ' + path);
  else if (/\.css(?:[?#]|$)/i.test(path)) assert.match(type, /^text\/css\b/i, 'asset MIME ' + path);
  else assert.doesNotMatch(type, /^text\/html\b/i, 'asset MIME ' + path);
}

for (const [alias, target] of [
  ['/about', '/company'],
  ['/company/about', '/company'],
  ['/professional-service', '/solutions/product-development'],
  ['/automation', '/solutions/automation'],
  ['/insights/system-development-cost-guide', '/insights/system-development-before-starting'],
  ['/services/system-development-cost', '/insights/system-development-before-starting'],
]) {
  const response = await request(alias);
  assert.equal(response.status, 301, alias);
  assert.equal(new URL(response.headers.get('location'), origin).pathname, target, alias);
  assert.ok(routes.includes(target) && !routes.includes(alias), alias);
  await response.body?.cancel();
}

for (const path of ['/insights/missing-hosting-smoke', '/assets/missing-hosting-smoke.js']) {
  const response = await request(path);
  assert.equal(response.status, 404, path);
  const html = await response.text();
  assert.match(html, /<h1>ページが見つかりません<\/h1>/, path);
  assert.match(html, /name="robots" content="noindex"/, path);
  assert.doesNotMatch(html, /rel="canonical"/, path);
}

console.log(`Checked ${routes.length} sitemap URLs, ${assets.size} linked assets, six redirects, and two real 404 responses.`);
