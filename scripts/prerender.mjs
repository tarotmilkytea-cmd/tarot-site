import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { render } from '../.ssr/entry-server.js';
import { pages, SITE_URL } from '../src/pages.js';
import { allProducts } from '../src/data.js';

const template = await readFile('dist/index.html', 'utf8');
const buildTime = Date.now();
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const serialize = value => JSON.stringify(value).replaceAll('<', '\\u003c');
const brand = { '@type': 'Organization', '@id': `${SITE_URL}/#brand`, name: 'Tarot Milky Tea', alternateName: ['타로밀키티', 'Tarot Milkytea', 'tarot.milkytea'], url: `${SITE_URL}/`, email: 'tarotmilkytea@gmail.com', founder: { '@id': `${SITE_URL}/#charlotte` }, sameAs: ['https://www.instagram.com/tarot.milkytea/', 'https://medium.com/@tarotmilkytea', 'https://www.threads.com/@tarot.milkytea'] };
const person = { '@type': 'Person', '@id': `${SITE_URL}/#charlotte`, name: 'Charlotte', url: `${SITE_URL}/about-charlotte/`, worksFor: { '@id': brand['@id'] }, sameAs: ['https://medium.com/@tarotmilkytea', 'https://www.instagram.com/tarot.milkytea/'] };
const website = { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: 'Tarot Milky Tea', alternateName: ['타로밀키티', 'Tarot Milkytea', 'tarot.milkytea'], url: `${SITE_URL}/`, inLanguage: 'en', publisher: { '@id': brand['@id'] } };

for (const page of pages) {
  const url = SITE_URL + page.path;
  const products = page.products ? allProducts.filter(product => page.products.includes(product.id)) : page.path === '/readings/' ? allProducts : [];
  const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' }];
  if (page.path !== '/') {
    if (page.path.startsWith('/readings/') && page.path !== '/readings/') crumbs.push({ '@type': 'ListItem', position: 2, name: 'Readings', item: SITE_URL + '/readings/' });
    crumbs.push({ '@type': 'ListItem', position: crumbs.length + 1, name: page.label, item: url });
  }
  const graph = [brand, person, website, { '@type': page.path === '/about-charlotte/' ? 'AboutPage' : 'WebPage', '@id': url + '#page', url, name: page.title, description: page.description, inLanguage: 'en', isPartOf: { '@id': website['@id'] } },
    ...(page.path === '/' ? [] : [{ '@type': 'BreadcrumbList', itemListElement: crumbs }]),
    ...products.map(product => ({ '@type': 'Service', '@id': `${SITE_URL}/readings/#${product.id}`, name: product.name, description: `${product.desc} ${product.cards}. ${product.pages.replace(/(\d+)pg/, '$1-page')}, delivered by email within ${product.time === '24hr' ? '24 hours' : product.time} after confirmed payment.`, serviceType: product.adult || product.cards.includes('Symbolon') ? 'Personal Symbolon reading' : (product.id === 'quick-check' ? 'Personal tarot reading' : 'Personal tarot and astrology reading'), provider: { '@id': person['@id'] }, offers: { '@type': 'Offer', price: product.price, priceCurrency: 'USD', url: `${SITE_URL}/readings/#${product.id}` } })),
  ];
  let html = template.replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(page.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escape(page.description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`)
    .replace('<div id="root"></div>', `<div id="root" data-build-time="${buildTime}">${render(page.path, buildTime)}</div>`);
  if (page.path !== '/') html = html.replace(/<link rel="preload" as="image"[^>]*>/g, '');
  const metadata = `
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Tarot Milky Tea" />
    <meta property="og:title" content="${escape(page.title)}" />
    <meta property="og:description" content="${escape(page.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${SITE_URL}/images/coquette-tea.webp" />
    <meta property="og:image:alt" content="Blue floral porcelain, milk tea and tarot cards in Charlotte's tea room" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escape(page.title)}" />
    <meta name="twitter:description" content="${escape(page.description)}" />
    <meta name="twitter:image" content="${SITE_URL}/images/coquette-tea.webp" />
    <script type="application/ld+json">${serialize({ '@context': 'https://schema.org', '@graph': graph })}</script>`;
  html = html.replace('</head>', metadata + '\n</head>');
  const file = join('dist', page.path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log(`Prerendered ${page.path}: ${Buffer.byteLength(html)} bytes`);
}

await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(page => `  <url><loc>${SITE_URL}${page.path}</loc></url>`).join('\n')}\n</urlset>\n`);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
const notFound = template.replace(/<title>[\s\S]*?<\/title>/, '<title>Page not found | Tarot Milky Tea</title>')
  .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex" />')
  .replace('<div id="root"></div>', `<div id="root" data-build-time="${buildTime}">${render('/404/', buildTime)}</div>`);
await writeFile('dist/404.html', notFound);
