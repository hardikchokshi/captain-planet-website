// Decides whether an order can be delivered. The rules are in products.js (DELIVERY).
// Nothing here touches the page, so online payment can use the same check later.
// A payment server must work out the order total itself, never take it from the browser.
//
// order: { zip, cents, unpriced, quote, pickup }
//   cents:    order total before tax, in cents
//   unpriced: true if the list has items without a price yet. They count as $0 toward a minimum.
//   pickup:   true if the customer collects the order, so no distance or minimum applies
//   quote:    true for a wholesale quote, which has no total yet
// Returns { ok, payable, reason, miles, minimum, short, fee } with minimum, short and fee in cents.
//   fee:     delivery charge. 0 is free, null means no charge has been set for that area.
//   ok:      the customer can send the order or request
//   payable: the customer can pay now. A payment page must check this one, not ok.
//   reason:  'ok', 'pickup'                (ok and payable)
//            'quote', 'unpriced', 'meet'   (ok, but something must be agreed before payment)
//            'no-zip', 'unknown-zip', 'too-far', 'under-minimum', 'under-meet'   (not ok)
//   'meet' is a request to meet at a pickup point past the delivery limit, and
//   'under-meet' is an order past that limit that is too small to ask.
function deliveryCheck(order, rules, zipPoints) {
  if (order.pickup && rules.pickup) return { ok: true, payable: true, reason: 'pickup' };
  const zip = (/^\s*(\d{5})(?:-?\d{4})?\s*$/.exec(order.zip) || [])[1];
  if (!zip) return { ok: false, payable: false, reason: 'no-zip' };

  const points = {};
  for (const line of zipPoints.trim().split('\n')) {
    const [code, lat, lon] = line.split(' ');
    points[code] = [+lat, +lon];
  }
  const from = points[rules.fromZip], to = points[zip];
  if (!from) throw new Error('DELIVERY.fromZip is not in zips.js');
  if (!to) {
    // zips.js holds every ZIP area for the prefixes in reach, so any other prefix is too far.
    const near = Object.keys(points).some(code => code.slice(0, 3) === zip.slice(0, 3));
    return { ok: false, payable: false, reason: near ? 'unknown-zip' : 'too-far' };
  }

  const rad = Math.PI / 180;
  const h = Math.sin((to[0] - from[0]) * rad / 2) ** 2 +
    Math.cos(from[0] * rad) * Math.cos(to[0] * rad) * Math.sin((to[1] - from[1]) * rad / 2) ** 2;
  const miles = 2 * 3958.8 * Math.asin(Math.sqrt(h));

  const total = (limit) => {
    const minimum = Math.round(limit.minimum * 100);
    return { miles, minimum, fee: limit.fee == null ? null : Math.round(limit.fee * 100), short: Math.max(0, minimum - order.cents) };
  };
  const local = rules.local && rules.local.zips.includes(zip) && rules.local;
  const zone = local || rules.minimums.find(m => miles <= m.upToMiles);
  if (!zone) {
    if (!rules.meet || miles > rules.meet.upToMiles) return { ok: false, payable: false, reason: 'too-far', miles };
    const meet = total(rules.meet), can = !meet.short || !!order.quote;
    return { ok: can, payable: false, reason: can ? 'meet' : 'under-meet', ...meet };
  }
  const sum = total(zone);
  if (order.quote) return { ok: true, payable: false, reason: 'quote', ...sum };
  if (sum.short) return { ok: false, payable: false, reason: 'under-minimum', ...sum };
  if (order.unpriced) return { ok: true, payable: false, reason: 'unpriced', ...sum };
  return { ok: true, payable: true, reason: 'ok', ...sum };
}
if (typeof module !== 'undefined') module.exports = deliveryCheck;
