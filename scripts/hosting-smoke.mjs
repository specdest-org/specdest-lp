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
for (const route of routes) {
  const response = await request(route);
  assert.equal(response.status, 200, route);
  assert.doesNotMatch(response.headers.get('x-robots-tag') ?? '', /(?:^|[\s,:])(?:noindex|none)(?:$|[\s,])/i, route);
  await response.body?.cancel();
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

console.log(`Checked ${routes.length} sitemap URLs, six redirects, and two real 404 responses.`);
