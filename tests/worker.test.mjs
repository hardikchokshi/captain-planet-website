// Run with: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker.mjs';
import catalog from '../products.js';

const at = 'https://captainplanetllc.com';
function shop(over = {}) {
  const calls = [];
  const env = { ORDERS: { check: async lines => Object.fromEntries(lines.map(x => [x.id, 'ok'])), place: async o => { calls.push(o); return { ok: true, number: 'CP-12345', review: '' }; } }, ASSETS: { fetch: async () => new Response('file') }, ...over };
  const send = async (path, body, headers = {}) => { const r = await worker.fetch(new Request(at + path, { method: 'POST', headers: { Origin: at, 'Content-Type': 'application/json', ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) }), env); return { status: r.status, body: await r.json() }; };
  return { send, calls, env };
}
const good = { key: '0123456789abcdef', name: 'Dana', contact: '(734) 555-0100', pickup: true, list: { p9: 2 } };

test('the total comes from the price list, not the browser', async () => { const s = shop(), r = await s.send('/api/order', { ...good, total: 1 }); assert.deepEqual(r, { status: 200, body: { number: 'CP-12345', payable: true, meet: false, pickup: true, fee: 0, total: 1376 } }); assert.equal(s.calls[0].lines[0].cents, 649); });
test('delivery rules are enforced here too', async () => {
  const s = shop(), go = (zip, packs) => s.send('/api/order', { ...good, pickup: false, zip, address: '1 Test St, Canton', list: { p9: packs } });
  assert.equal((await go('48188', 1)).body.error, 'delivery'); assert.equal((await go('10001', 100)).body.error, 'delivery'); assert.equal((await go('', 100)).body.error, 'delivery'); assert.equal(s.calls.length, 0);
  assert.equal((await go('48188', 5)).body.payable, true);
  assert.equal((await s.send('/api/order', { ...good, pickup: false, zip: '48188', list: { p9: 5 } })).status, 400);
});
test('a far order is a request that is not payable', async () => { const s = shop(), r = await s.send('/api/order', { ...good, pickup: false, zip: '48430', list: { p9: 40 } }); assert.equal(r.body.payable, false); assert.equal(r.body.meet, true); assert.equal(s.calls[0].meet, true); });
test('an order with unchecked stock is not payable', async () => { const s = shop({ ORDERS: { place: async () => ({ ok: true, number: 'CP-1', review: 'stock', zelle: { qr: 'x' } }) } }), r = await s.send('/api/order', good); assert.equal(r.body.payable, false); assert.equal(r.body.zelle, undefined); });
test('bad orders are refused', async () => {
  const s = shop();
  for (const bad of [{ list: {} }, { list: { nope: 1 } }, { list: { p9: 1.5 } }, { list: { p9: -1 } }, { list: { p9: '2' } }, { list: { b4: 1 } }, { list: null }, { name: ' ' }, { contact: '123' }, { key: 'x' }]) assert.equal((await s.send('/api/order', { ...good, ...bad })).status, 400, JSON.stringify(bad));
  assert.equal((await s.send('/api/order', 'null')).status, 400); assert.equal((await s.send('/api/order', '{')).status, 400); assert.equal((await s.send('/api/order', good, { Origin: 'https://evil.example' })).status, 403); assert.equal((await s.send('/api/order', 'x'.repeat(7000))).status, 413); assert.equal(s.calls.length, 0);
});
test('limits and outages are reported, so the page can fall back to a message', async () => { assert.equal((await shop({ ORDER_LIMIT: { limit: async () => ({ success: false }) } }).send('/api/order', good)).status, 429); assert.equal((await shop({ ORDERS: undefined }).send('/api/order', good)).status, 503); assert.equal((await shop({ ORDERS: { place: async () => { throw Error('x'); } } }).send('/api/order', good)).status, 503); });
test('a delivery charge is added to the total and passed on, and pickup never has one', async t => {
  const zone = catalog.DELIVERY.minimums.at(-1), was = zone.fee; zone.fee = 10; t.after(() => { zone.fee = was; });
  const s = shop(), far = { ...good, pickup: false, zip: '48170', address: '1 Test St, Plymouth', list: { p9: 20 } };
  const r = await s.send('/api/order', far); assert.equal(r.body.total, 12980 + 779 + 1000); assert.equal(s.calls[0].fee, 1000);
  assert.equal((await s.send('/api/order', { ...far, pickup: true })).body.total, 12980 + 779);
  assert.equal((await s.send('/api/order', { ...far, zip: '48188' })).body.fee, 0);
});
test('an item marked not available can be ordered only once the inventory has a count for it', async () => {
  const answer = word => shop({ ORDERS: { check: async lines => Object.fromEntries(lines.map(x => [x.id, word])), place: async () => ({ ok: true, number: 'CP-1', review: '' }) } }), list = { cup16: 1 };
  const unknown = await answer('ask').send('/api/stock', { list }); assert.equal(unknown.body.stock.cup16, 'none'); assert.equal(unknown.body.stock.p9, 'ask');
  assert.deepEqual((await answer('ask').send('/api/order', { ...good, list })).body, { error: 'stock', stock: { cup16: 'none' } });
  assert.equal((await answer('ok').send('/api/order', { ...good, list })).status, 200);
});

test('a message is emailed to the business only, with the customer as the reply address', async () => {
  const sent = [], s = shop({ ORDERS: undefined, EMAIL: { send: async m => { sent.push(m); return { messageId: '1' }; } } });
  const ask = { name: 'Dana\nBcc: x@evil.example', contact: 'dana@example.com', text: 'Hello\nDo you have trays?', to: 'x@evil.example' };
  assert.deepEqual(await s.send('/api/message', ask), { status: 200, body: { sent: true } });
  assert.equal(sent[0].to, catalog.SITE.email); assert.equal(sent[0].replyTo, 'dana@example.com'); assert.ok(!sent[0].subject.includes('\n')); assert.ok(sent[0].text.startsWith('Hello\nDo you have trays?'));
  await s.send('/api/message', { ...ask, contact: '(734) 555-0100' }); assert.equal(sent[1].replyTo, undefined); assert.match(sent[1].text, /call or text/);
  for (const bad of [{ name: '' }, { text: ' ' }, { contact: 'dana' }, { contact: 'a@b.co, c@d.co' }, { trap: 'x' }]) assert.equal((await s.send('/api/message', { ...ask, ...bad })).status, 400, JSON.stringify(bad));
  assert.equal((await s.send('/api/message', ask, { Origin: 'https://evil.example' })).status, 403); assert.equal(sent.length, 2);
});
test('a message that cannot be sent is reported', async () => {
  const ask = { name: 'Dana', contact: 'dana@example.com', text: 'Hi' }, ok = { send: async () => ({}) }, no = { limit: async () => ({ success: false }) };
  assert.equal((await shop({ EMAIL: undefined }).send('/api/message', ask)).status, 503);
  assert.equal((await shop({ EMAIL: { send: async () => { throw Error('x'); } } }).send('/api/message', ask)).status, 503);
  assert.equal((await shop({ EMAIL: ok, MESSAGE_LIMIT: no }).send('/api/message', ask)).status, 429);
  assert.equal((await shop({ EMAIL: ok, MESSAGE_CAP: no }).send('/api/message', ask)).status, 429);
});
