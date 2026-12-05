import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const script = fileURLToPath(new URL('./seo-audit.mjs', import.meta.url));
const origin = 'https://specdest.com';
const page = (canonical, links, title) => '<title>' + title + '</title>' +
  '<meta name="description" content="' + title + ': ' + 'Japanese buyer description. '.repeat(3) + '" />' +
  '<link rel="canonical" href="' + canonical + '" />' + '<h1>Test page</h1>' + links;

async function audit(t, { homeLinks, guideCanonical = origin + '/guide', sitemapEntries = ['/', '/guide'], guideMeta = '', guideTitle = 'Guide page', robots = 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n' }) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'specdest-seo-audit-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const dist = path.join(root, 'dist');
  await mkdir(path.join(dist, 'guide'), { recursive: true });
  await Promise.all([
    writeFile(path.join(dist, 'index.html'), page(origin + '/', homeLinks, 'Home page')),
    writeFile(path.join(dist, 'guide', 'index.html'), guideMeta + page(guideCanonical, '<a href="/">Home</a>', guideTitle)),
    writeFile(path.join(dist, 'sitemap.xml'), '<urlset>' + sitemapEntries.map((p) => '<url><loc>' + origin + p + '</loc></url>').join('') + '</urlset>'),
    writeFile(path.join(dist, 'robots.txt'), robots),
  ]);
  return spawnSync(process.execPath, [script], { cwd: root, encoding: 'utf8' });
}

test('accepts crawlable canonical navigation and a static sitemap link', async (t) => {
  const run = await audit(t, { homeLinks: '<a href="/guide?src=home#section">Guide</a><a href="/sitemap.xml">Sitemap</a>' });
  assert.equal(run.status, 0, run.stdout + run.stderr);
});

test('reports a missing link, an orphan, a bad canonical, and a sitemap mismatch', async (t) => {
  const run = await audit(t, {
    homeLinks: '<a href="/gone">Gone</a><a href="https://www.specdest.com/guide">Old host</a>',
    guideCanonical: origin + '/',
    sitemapEntries: ['/', '/', '/gone'],
  });
  assert.equal(run.status, 1, run.stdout + run.stderr);
  for (const error of ['invalid or redirected internal link /gone', 'no inbound internal links', 'bad canonical', 'duplicate sitemap URLs', 'missing sitemap URL', 'unexpected sitemap URL', 'noncanonical internal link']) {
    assert.ok(run.stdout.includes(error), run.stdout);
  }
});

test('blocks noindex on public routes and a missing canonical sitemap declaration', async (t) => {
  const run = await audit(t, {
    homeLinks: '<a href="/guide">Guide</a>',
    guideMeta: "<meta content='FOLLOW, NoIndex' NAME='Googlebot'>",
    robots: 'User-agent: *\nAllow: /\n# Sitemap: https://specdest.com/sitemap.xml\n',
  });
  assert.equal(run.status, 1, run.stdout + run.stderr);
  assert.match(run.stdout, /noindex directive on sitemap page \(googlebot\)/);
  assert.match(run.stdout, /missing canonical sitemap declaration/);
});

test('allows snippet restrictions that do not prohibit indexing', async (t) => {
  const run = await audit(t, {
    homeLinks: '<a href="/guide">Guide</a>',
    guideMeta: '<meta name="robots" content="index, nosnippet" />',
  });
  assert.equal(run.status, 0, run.stdout + run.stderr);
});

test('reports duplicate descriptions and titles after whitespace normalization', async (t) => {
  const run = await audit(t, {
    homeLinks: '<a href="/guide">Guide</a>',
    guideTitle: '  Home  page',
  });
  assert.equal(run.status, 1, run.stdout + run.stderr);
  assert.match(run.stdout, /ISSUE \/ \| duplicate title also on \/guide; duplicate meta description also on \/guide/);
  assert.match(run.stdout, /ISSUE \/guide \| duplicate title also on \/; duplicate meta description also on \//);
});
