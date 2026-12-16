import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const serverFile = path.join(root, 'dist-server', 'entry-server.js');
const { render, siteRoutes } = await import(pathToFileURL(serverFile).href);
const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
// Inline the existing stylesheet only on the homepage to eliminate its render-blocking request.
const stylesheetLink = template.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/)?.[0];
if (!stylesheetLink) throw new Error('Unable to locate Vite stylesheet link');
const stylesheetPath = stylesheetLink.match(/href="([^"]+)"/)?.[1];
if (!stylesheetPath) throw new Error('Unable to locate Vite stylesheet path');
const homeCss = await fs.readFile(path.join(dist, stylesheetPath.slice(1)), 'utf8');
const baseUrl = 'https://specdest.com';
const routeByPath = new Map(siteRoutes.map((route) => [route.path, route]));
const sectionLabels = new Map([
  ['/insights', 'お役立ち記事'],
  ['/cases', '導入事例'],
  ['/solutions', 'ソリューション'],
  ['/challenges', '課題から探す'],
  ['/company', '会社情報'],
]);

function breadcrumbsFor(route) {
  const segments = route.path.split('/').filter(Boolean);
  if (!segments.length) return [];
  // Service pages visibly link back to Solutions. There is no /services index.
  const ancestors = segments[0] === 'services'
    ? ['/solutions']
    : segments.slice(0, -1).map((_, index) => '/' + segments.slice(0, index + 1).join('/'));
  return ['/', ...ancestors.filter((path) => routeByPath.has(path)), route.path].map((path, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: path === '/' ? 'Specdest' : sectionLabels.get(path) ?? routeByPath.get(path).title.split('|')[0].trim(),
    item: baseUrl + path,
  }));
}

function jsonLdFor(route) {
  const url = `${baseUrl}${route.path === '/' ? '/' : route.path}`;
  const breadcrumbs = breadcrumbsFor(route);
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      name: 'Specdest株式会社',
      url: baseUrl,
      email: 'info@specdest.com',
      telephone: '+81-50-5896-5929',
      address: { '@type': 'PostalAddress', addressCountry: 'JP', addressRegion: '東京都', addressLocality: '港区', streetAddress: '南青山3-1-36 青山丸竹ビル6F' },
    },
    {
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      url: baseUrl,
      name: 'Specdest',
      publisher: { '@id': `${baseUrl}/#organization` },
    },
  ];

  if (breadcrumbs.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': url + '#breadcrumb',
      itemListElement: breadcrumbs,
    });
  }

  if (route.path.startsWith('/insights/')) {
    graph.push({
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: route.title.split('|')[0].trim(),
      description: route.description,
      mainEntityOfPage: url,
      inLanguage: 'ja',
      ...(route.publishedAt ? { datePublished: route.publishedAt } : {}),
      ...(route.updatedAt ? { dateModified: route.updatedAt } : {}),
      author: { '@id': `${baseUrl}/#organization` },
      publisher: { '@id': `${baseUrl}/#organization` },
    });
  }

  if (route.path.startsWith('/services/') || route.path.startsWith('/solutions/')) {
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: route.title.split('|')[0].trim(),
      description: route.description,
      provider: { '@id': `${baseUrl}/#organization` },
      areaServed: { '@type': 'Country', name: 'Japan' },
    });
  }

  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;
}

function htmlFor(route) {
  const url = `${baseUrl}${route.path === '/' ? '/' : route.path}`;
  const pageTemplate = route.path === '/' ? template.replace(stylesheetLink, `<style>${homeCss}</style>`) : template;
  return pageTemplate
    .replace('<!--app-html-->', render(route.path))
    .replace('</head>', `${route.path === '/' ? '<meta name="business-profile-verification" content="egItgAnyfET4v_4JtTbLeefXMxPyXRyT8TZtV9lvWks">\n' : ''}</head>`)
    .replace('</head>', `${route.path === '/' ? '<link rel="preload" as="image" href="/images/home/hero-poster-mobile.webp" media="(max-width: 640px)" fetchpriority="high" />\n<link rel="preload" as="image" href="/images/home/hero-poster.webp" media="(min-width: 641px)" fetchpriority="high" />\n' : ''}${jsonLdFor(route)}\n</head>`)
    .replace(/<title>.*?<\/title>/, `<title>${route.title}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${route.description}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${route.title}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${route.description}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`);
}

for (const route of siteRoutes) {
  const target = route.path === '/' ? path.join(dist, 'index.html') : path.join(dist, route.path.slice(1), 'index.html');
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, htmlFor(route));
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${siteRoutes.map((route) => `  <url><loc>${baseUrl}${route.path}</loc></url>`).join('\n')}\n</urlset>\n`;
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap);
await fs.writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`);
await fs.rm(path.join(root, 'dist-server'), { recursive: true, force: true });
console.log(`Prerendered ${siteRoutes.length} routes with sitemap and robots.txt`);
