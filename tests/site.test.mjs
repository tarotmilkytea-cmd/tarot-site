import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pages, SITE_URL, findPage } from '../src/pages.js';
import { allProducts } from '../src/data.js';
import { bookingUrl, trackReading } from '../src/tracking.js';

test('all fourteen services have unique prefilled booking choices with matching prices', () => {
  assert.equal(allProducts.length, 14);
  assert.equal(new Set(allProducts.map(p => p.formChoice)).size, 14);
  for (const product of allProducts) {
    const url = new URL(bookingUrl(product));
    assert.equal(url.hostname, 'docs.google.com');
    assert.equal(url.searchParams.get('srd'), 'true');
    assert.equal(url.searchParams.get('entry.930116636'), product.formChoice);
    assert.ok(product.formChoice.startsWith(`$${product.price} `), product.id);
  }
});

test('every route ships its actual H1, unique metadata, valid schema and working internal paths in raw HTML', async () => {
  const titles = new Set();
  for (const page of pages) {
    const html = await readFile(join('dist', page.path, 'index.html'), 'utf8');
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, page.path);
    assert.ok(html.includes(`rel="canonical" href="${SITE_URL + page.path}"`));
    assert.ok(html.includes('property="og:title"'));
    assert.ok(html.includes('name="twitter:card"'));
    assert.ok(!html.includes('noindex'));
    const title = html.match(/<title>(.*?)<\/title>/)[1];
    assert.ok(!titles.has(title)); titles.add(title);
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    for (const service of schema['@graph'].filter(item => item['@type'] === 'Service')) {
      const product = allProducts.find(p => p.name === service.name);
      assert.equal(service.offers.price, product.price);
      assert.ok(html.includes(product.name.replaceAll('&', '&amp;').replaceAll("'", '&#x27;')));
    }
    for (const match of html.matchAll(/href="(\/[^"?#]*)(?:[?#][^"]*)?"/g)) {
      if (!match[1].includes('.')) assert.ok(findPage(match[1]), `${page.path}: ${match[1]}`);
    }
  }
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  assert.equal((sitemap.match(/<loc>/g) || []).length, pages.length);
  for (const page of pages) assert.ok(sitemap.includes(`<loc>${SITE_URL + page.path}</loc>`));
  assert.ok((await readFile('dist/robots.txt', 'utf8')).includes('Sitemap:'));
});

test('real samples are clearly scoped and related products follow the reading CTA', async () => {
  const home = await readFile('dist/index.html', 'utf8');
  assert.ok(home.indexOf('id="sample-heading"') < home.indexOf('id="testimonials-title"'));
  assert.ok(home.indexOf('class="closing ') < home.indexOf('id="restree"'));
  assert.ok(home.indexOf('class="closing ') < home.indexOf('id="journals"'));
  const sample = await readFile('dist/sample-readings/index.html', 'utf8');
  assert.ok(sample.includes('actual Tarot Milky Tea readings'));
  assert.ok(sample.includes('not a promised length'));
  assert.ok(sample.includes('/samples/deep-dive-excerpt.pdf'));
  assert.ok(!sample.includes('fictional example'));
  for (const match of sample.matchAll(/(?:src|href)="(\/samples\/[^"]+)"/g)) assert.ok((await readFile(join('dist', match[1]))).length > 0);
});

test('analytics deduplicates views, allows no purchase event and sends no customer data', () => {
  global.window = { dataLayer: [] };
  const product = { ...allProducts[1], email: 'must-not-send', question: 'private', birthDate: 'private' };
  trackReading('view_reading', product);
  trackReading('view_reading', product);
  trackReading('select_reading', product);
  trackReading('begin_request', product);
  trackReading('payment_confirmed', product);
  const queuedEvents = window.dataLayer.filter(item => item.event);
  const gaEvents = window.dataLayer.filter(item => item[0] === 'event');
  assert.equal(gaEvents.length, 3);
  assert.deepEqual(gaEvents.map(item => item[1]), ['view_reading', 'select_reading', 'begin_request']);
  for (const event of gaEvents) {
    assert.equal(event[2].send_to, 'G-PQYYEZXW40');
    assert.equal(event[2].value, undefined);
    assert.equal(event[2].email, undefined);
    assert.equal(event[2].question, undefined);
    assert.equal(event[2].birthDate, undefined);
  }
  assert.deepEqual(queuedEvents.map(item => item.event), ['view_reading', 'select_reading', 'begin_request']);
  for (const event of queuedEvents) assert.deepEqual(Object.keys(event), ['event', 'service_id', 'listed_price', 'currency']);
  delete global.window;
});
