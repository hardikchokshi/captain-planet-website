// The shop's server side: /api/stock, /api/order and /api/message. Every other address is a plain file.
// ORDERS is a private link to the inventory app. It answers with stock words ('ok', 'short', 'out', 'none', 'ask'), never counts.
// Prices, tax and delivery rules are worked out here from products.js. Nothing the browser says about money is used.
import catalog from './products.js';
import deliveryCheck from './delivery.js';
import zipPoints from './zips.js';

const { SITE, PRODUCTS, DELIVERY, TAX_PERCENT } = catalog;
const reply = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const text = (value, max) => typeof value === 'string' ? value.replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim().slice(0, max) : '';

// { id: packs } from the browser, as known products with whole pack counts. Null if anything is off.
function readList(list) {
  if (!list || typeof list !== 'object' || Array.isArray(list)) return null;
  const lines = [];
  for (const [id, packs] of Object.entries(list)) {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product || !Number.isInteger(packs) || packs < 1 || packs > 9999) return null;
    lines.push({ id, name: product.name, packs, perPack: product.perPack, cents: Math.round(product.price * 100) });
  }
  return lines;
}

// Stands in for the visitor's address in the records, to limit how many orders one visitor can leave waiting.
async function visitorOf(request) {
  const ip = request.headers.get('CF-Connecting-IP') || '', network = ip.includes(':') ? ip.split(':').slice(0, 4).join(':') : ip;
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('captain-planet ' + network));
  return [...new Uint8Array(hash)].slice(0, 12).map(b => b.toString(16).padStart(2, '0')).join('');
}

// An item marked `available: false` is offered only once the inventory has a real count for it.
const settle = answer => Object.fromEntries(Object.entries(answer).map(([id, word]) => [id, word === 'ask' && PRODUCTS.find(p => p.id === id)?.available === false ? 'none' : word]));

async function stock(body, env) {
  const lines = readList(body.list);
  if (!lines) return reply({ error: 'invalid' }, 400);
  const wanted = Object.fromEntries(lines.map(line => [line.id, line]));
  return reply({ stock: settle(await env.ORDERS.check(PRODUCTS.map(p => wanted[p.id] || { id: p.id, packs: 1, perPack: p.perPack }))) });
}

async function order(body, env, visitor) {
  const lines = readList(body.list), name = text(body.name, 80), contact = text(body.contact, 40), key = text(body.key, 40), digits = contact.replace(/\D/g, '');
  if (!lines?.length || !name || digits.length < 10 || digits.length > 15 || !/^[\w-]{16,40}$/.test(key) || lines.some(line => !line.cents || !line.perPack)) return reply({ error: 'invalid' }, 400);
  const pickup = body.pickup === true, zip = pickup ? '' : text(body.zip, 10), subtotal = lines.reduce((sum, line) => sum + line.cents * line.packs, 0);
  const delivery = deliveryCheck({ zip, cents: subtotal, unpriced: false, quote: false, pickup }, DELIVERY, zipPoints);
  const address = pickup ? '' : text(body.address, 160);
  if (!delivery.ok) return reply({ error: 'delivery' }, 409);
  if (delivery.reason === 'ok' && !address) return reply({ error: 'invalid' }, 400);
  const doubtful = lines.filter(line => PRODUCTS.find(p => p.id === line.id).available === false);
  if (doubtful.length) {
    const known = settle(await env.ORDERS.check(doubtful));
    if (Object.values(known).includes('none')) return reply({ error: 'stock', stock: known }, 409);
  }
  const fee = delivery.fee || 0;
  const placed = await env.ORDERS.place({ key, name, contact, pickup, zip, city: address, note: text(body.note, 500), lines, visitor, meet: delivery.reason === 'meet', fee, miles: delivery.miles === undefined ? null : Math.max(1, Math.round(delivery.miles)) });
  if (!placed.ok) return placed.reason === 'stock' ? reply({ error: 'stock', stock: placed.stock }, 409) : reply({ error: 'unavailable' }, 503);
  const tax = Math.round(subtotal * TAX_PERCENT / 100);
  const payable = delivery.payable && !placed.review;
  return reply({ number: placed.number, payable, ...(payable && placed.zelle && { zelle: placed.zelle }), meet: delivery.reason === 'meet', pickup, fee, total: subtotal + tax + fee });
}

// Emails a customer's message to the business. It can only ever go to that one address (see send_email in wrangler.jsonc).
async function message(body, env) {
  const line = (value, max) => text(value, max).replace(/\s+/g, ' ');
  const name = line(body.name, 80), contact = line(body.contact, 100), words = text(body.text, 4000), digits = contact.replace(/\D/g, '');
  const email = /^[^\s@<>",;:]+@[^\s@<>",;:]+\.[^\s@<>",;:]+$/.test(contact);
  // `trap` is a box people can't see. Only programs fill it in.
  if (!name || !words || body.trap || !(email || (digits.length >= 10 && digits.length <= 15))) return reply({ error: 'invalid' }, 400);
  await env.EMAIL.send({
    to: SITE.email, from: { email: 'shop@captainplanetllc.com', name: 'Captain Planet shop' }, ...(email && { replyTo: contact }),
    subject: `Shop message from ${name}`,
    text: `${words}\n\n--\nSent from the form on captainplanetllc.com\nName: ${name}\nContact: ${contact}\n${email ? 'Press Reply to answer this customer.' : 'This customer left a phone number, so call or text them. Replying to this email won’t reach them.'}`,
  });
  return reply({ sent: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url), handler = { '/api/stock': stock, '/api/order': order, '/api/message': message }[url.pathname];
    if (!handler) return url.pathname.startsWith('/api/') ? reply({ error: 'not found' }, 404) : env.ASSETS.fetch(request);
    if (request.method !== 'POST') return reply({ error: 'method' }, 405);
    // Other websites cannot send orders from their visitors' browsers.
    if (request.headers.get('Origin') !== url.origin || !request.headers.get('Content-Type')?.startsWith('application/json')) return reply({ error: 'forbidden' }, 403);
    try {
      const visitor = await visitorOf(request), limit = { '/api/order': env.ORDER_LIMIT, '/api/message': env.MESSAGE_LIMIT }[url.pathname] || env.STOCK_LIMIT;
      if (limit && !(await limit.limit({ key: visitor })).success) return reply({ error: 'busy' }, 429);
      // A cap on everyone together, so a flood from many addresses can't fill the inbox.
      if (handler === message && env.MESSAGE_CAP && !(await env.MESSAGE_CAP.limit({ key: 'all' })).success) return reply({ error: 'busy' }, 429);
      if (!(handler === message ? env.EMAIL : env.ORDERS)) return reply({ error: 'unavailable' }, 503);
      const raw = await request.text();
      if (raw.length > 6000) return reply({ error: 'invalid' }, 413);
      let body; try { body = JSON.parse(raw); } catch { body = null; }
      return body && typeof body === 'object' ? await handler(body, env, visitor) : reply({ error: 'invalid' }, 400);
    } catch (error) {
      console.error('Shop request failed:', error?.message);
      return reply({ error: 'unavailable' }, 503);
    }
  },
};
