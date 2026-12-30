// Product pages repeat facts from products.js so search engines can read them. These checks fail when the two differ.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import catalog from '../products.js';

const { PRODUCTS, DELIVERY } = catalog;
const read = name => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');
const usd = n => '$' + n.toFixed(2);

for (const product of PRODUCTS.filter(p => p.page)) test(`${product.page} matches products.js`, () => {
  const html = read(`${product.page}.html`), url = `https://captainplanetllc.com/${product.page}`;
  const data = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)[1])['@graph'];
  const item = data.find(d => d['@type'] === 'Product');
  assert.equal(item.sku, product.id);
  assert.equal(item.offers.price, product.price.toFixed(2));
  assert.ok(item.name.endsWith(`pack of ${product.perPack}`));
  assert.ok(html.includes(`<strong>${usd(product.price)}</strong> for a pack of ${product.perPack}`));
  assert.ok(new RegExp(`name="description" content="[^"]*\\${usd(product.price)} for a pack of ${product.perPack}`).test(html));
  for (const [, guests, packs, price] of html.matchAll(/<tr><td>Up to (\d+)<\/td><td>(\d+)<\/td><td>(\$[\d.]+)<\/td>/g)) {
    assert.equal(+guests, packs * product.perPack);
    assert.equal(price, usd(packs * product.price));
  }
  assert.ok(html.includes(`A full case is ${product.perCase} plates`));
  assert.ok(html.includes(`free in ${DELIVERY.local.town} on orders of $${DELIVERY.local.minimum} or more`));
  const zone = DELIVERY.minimums.at(-1);
  assert.ok(html.includes(`Up to ${zone.upToMiles} miles from Canton, it’s free on orders of $${zone.minimum} or more`));
  assert.ok(html.includes(`data-item="${product.id}"`) && html.includes(`?add=${product.id}#order`));
  assert.ok(html.includes(`<link rel="canonical" href="${url}">`));
  assert.ok(read('sitemap.xml').includes(`<loc>${url}</loc>`));
});

test('the home page business details are valid', () => {
  const graph = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(read('index.html'))[1])['@graph'];
  assert.equal(graph.length, 2);
  assert.equal(graph[1].address.streetAddress, undefined);
});
