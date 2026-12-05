import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const origin = "https://specdest.com";
const htmlFiles = [];
const publicFiles = new Set();

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    if (entry.isFile()) {
      publicFiles.add('/' + path.relative(dist, full).split(path.sep).join('/'));
      if (entry.name === 'index.html') htmlFiles.push(full);
    }
  }
}

function stripTags(value) {
  return value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function getRoute(file) {
  const relative = path.relative(dist, file);
  if (relative === 'index.html') return '/';
  return '/' + path.dirname(relative).replace(/\\/g, '/');
}
function auditHtml(route, html) {
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1]?.trim() ?? '';
  const description = html.match(/<meta name="description" content="([^"]*)" \/>/)?.[1] ?? '';
  const canonical = html.match(/<link rel="canonical" href="([^"]*)" \/>/)?.[1] ?? '';
  const h1s = [...html.matchAll(/<h1[^>]*>(.*?)<\/h1>/gs)].map((match) => stripTags(match[1]));
  const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
  const missingAlt = imgs.filter((tag) => !/\balt="[^"]*"/.test(tag));
  const issues = [];

  if (!title) issues.push('missing title');
  if (title.length > 70) issues.push(`title too long ${title.length}`);
  if (description.length < 50) issues.push(`meta description too short ${description.length}`);
  if (description.length > 160) issues.push(`meta description too long ${description.length}`);
  if (h1s.length !== 1) issues.push(`H1 count ${h1s.length}`);
  if (canonical !== origin + route) issues.push(`bad canonical ${canonical}`);
  if (canonical.includes('www.specdest.com')) issues.push('canonical uses www');
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const attributes = new Map([...tag.matchAll(/\s([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)]
      .map(([, key, double, single, bare]) => [key.toLowerCase(), double ?? single ?? bare]));
    const name = attributes.get('name')?.trim().toLowerCase();
    const directives = (attributes.get('content') ?? '').toLowerCase().split(/[\s,]+/);
    if (['robots', 'googlebot'].includes(name) && directives.some((value) => ['noindex', 'none'].includes(value))) {
      issues.push('noindex directive on sitemap page (' + name + ')');
    }
  }
  if (missingAlt.length) issues.push(`images missing alt ${missingAlt.length}`);

  const links = [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"/gi)].map(([, href]) => href);
  return { route, title, description, canonical, links, issues };
}
await walk(dist);
const reports = [];
for (const file of htmlFiles.sort()) {
  const html = await fs.readFile(file, 'utf8');
  reports.push(auditHtml(getRoute(file), html));
}

const sitemap = await fs.readFile(path.join(dist, 'sitemap.xml'), 'utf8');
const robots = await fs.readFile(path.join(dist, 'robots.txt'), 'utf8');
const expectedUrls = new Set(reports.map(({ route }) => origin + route));
const sitemapEntries = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
const sitemapUrls = new Set(sitemapEntries);
const siteIssues = [];
const robotsIssues = [];
const robotsLines = robots.split(/\r?\n/).map((line) => line.split('#')[0].trim());
const robotsSitemaps = robotsLines.flatMap((line) => line.match(/^sitemap:\s*(\S+)$/i)?.slice(1) ?? []);
if (!robotsSitemaps.includes(origin + '/sitemap.xml')) robotsIssues.push('missing canonical sitemap declaration');
if (sitemapUrls.size !== sitemapEntries.length) siteIssues.push('duplicate sitemap URLs');
for (const url of expectedUrls) if (!sitemapUrls.has(url)) siteIssues.push('missing sitemap URL ' + url);
for (const url of sitemapUrls) if (!expectedUrls.has(url)) siteIssues.push('unexpected sitemap URL ' + url);

const incoming = new Set();
for (const report of reports) {
  const invalid = new Set();
  for (const href of report.links) {
    if (href.startsWith('#')) continue;
    let target;
    try {
      target = new URL(href, origin + report.route);
    } catch {
      invalid.add('invalid href ' + href);
      continue;
    }
    if (target.hostname !== 'specdest.com' && target.hostname !== 'www.specdest.com') continue;
    if (target.origin !== origin) {
      invalid.add('noncanonical internal link ' + href);
    } else if (expectedUrls.has(origin + target.pathname)) {
      if (target.pathname !== report.route) incoming.add(target.pathname);
    } else if (!publicFiles.has(target.pathname) || /(?:^|\/)index\.html$/.test(target.pathname) || target.pathname === '/404.html') {
      invalid.add('invalid or redirected internal link ' + href);
    }
  }
  report.issues.push(...invalid);
}
for (const report of reports) {
  if (report.route !== '/' && !incoming.has(report.route)) report.issues.push('no inbound internal links');
}

for (const [field, label] of [['title', 'title'], ['description', 'meta description']]) {
  const byValue = new Map();
  for (const report of reports) {
    const value = report[field].normalize('NFKC').replace(/\s+/g, ' ').trim().toLowerCase();
    if (!value) continue;
    if (!byValue.has(value)) byValue.set(value, []);
    byValue.get(value).push(report);
  }
  for (const group of byValue.values()) {
    if (group.length < 2) continue;
    for (const report of group) {
      const otherRoutes = group.filter((other) => other !== report).map((other) => other.route);
      report.issues.push('duplicate ' + label + ' also on ' + otherRoutes.join(', '));
    }
  }
}

const issueReports = reports.filter((report) => report.issues.length > 0);
console.log(`pages ${reports.length}`);
console.log(`pages_with_issues ${issueReports.length}`);
for (const report of issueReports) {
  console.log(`ISSUE ${report.route} | ${report.issues.join('; ')} | title=${report.title}`);
}

for (const issue of siteIssues) console.log('ISSUE sitemap | ' + issue);
for (const issue of robotsIssues) console.log('ISSUE robots | ' + issue);
console.log(`sitemap_urls ${(sitemap.match(/<url>/g) ?? []).length}`);
console.log(`sitemap_uses_www ${sitemap.includes('www.specdest.com')}`);
console.log(`robots_uses_www ${robots.includes('www.specdest.com')}`);
console.log(`canonical_uses_www ${reports.some((report) => report.canonical.includes('www.specdest.com'))}`);

if (issueReports.length || siteIssues.length || robotsIssues.length || sitemap.includes('www.specdest.com') || robots.includes('www.specdest.com')) {
  process.exitCode = 1;
}
