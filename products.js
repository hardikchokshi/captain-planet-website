// ---------------------------------------------------------------
// EDIT THIS FILE to change contact details, products and prices.
// Keep the quotes and commas as they are.
// ---------------------------------------------------------------
const SITE = {
  email: 'captainplanetllc.mi@gmail.com',
  phone: '+1 (734) 772-3655',
  whatsapp: true, // false hides the "Send on WhatsApp" button
};

// Delivery rules. Distance is a straight line from fromZip to the middle of the customer's ZIP code.
// local:      your own town, by ZIP code instead of miles. fee is the delivery charge in dollars, 0 for free.
// minimum:    smallest order, in dollars before tax, up to that many miles
// The last line is also the farthest you deliver. Keep the lines in order of distance.
// meet:       past that, orders of at least `minimum` can ask to meet at a pickup point closer to the customer.
//             It is only a request: you agree the place before the customer pays. Use null to turn it off.
const DELIVERY = {
  fromZip: '48188',
  pickup: 'Canton', // town shown for pickup, any order size. Use '' to stop offering pickup.
  local: { town: 'Canton', zips: ['48187', '48188'], minimum: 25, fee: 0 },
  minimums: [
    { upToMiles: 15, minimum: 75, fee: 0 },
  ],
  meet: { upToMiles: 50, minimum: 150 },
};

// Michigan sales tax added to each order, in percent.
const TAX_PERCENT = 6;

// type:          plate, bowl, cup or clam
// size:          outside size, shown under the description. Leave '' to hide it.
// perCase:       pieces in a full case, shown to business buyers. Use 0 to hide it.
// price:         retail price for one pack, before tax. Use 0 to show "Ask for price".
// perPack:       pieces in a pack. Use 0 to hide it.
// drawing:       plate, three, tray, thali, bowl, cup, box (square) or longbox
// scale:         how large the drawing appears (about 0.7 to 1.1)
// microwaveSafe: true only if this is confirmed for that item
// id:            any short unique name
// page:          the item's own page, if it has one. That page repeats the price, pack size and delivery rules,
//                so change them there too. `node --test` fails if they differ.
// available:     add `available: false` while you don't stock an item. It stays on the page but can't be ordered.
//                Used while the inventory app can't be reached or has no count for the item. Otherwise the app decides.
const PRODUCTS = [
  { id: 'p9', name: '9 in round plate', use: 'Everyday meals and buffets', type: 'plate', size: 'About 8.9 in across, 0.8 in deep', perPack: 50, perCase: 500, price: 6.49, drawing: 'plate', scale: 0.95, microwaveSafe: true },
  { id: 'p10', name: '10 in round plate', use: 'Full dinners', type: 'plate', size: 'About 9.8 in across, 0.7 in deep', perPack: 50, perCase: 500, price: 7.49, drawing: 'plate', scale: 1.05, microwaveSafe: true },
  { id: 'p10c', name: '10 in 3-compartment plate', use: 'Keeps mains and sides apart', type: 'plate', size: 'About 10 in across, 0.9 in deep', perPack: 50, perCase: 500, price: 6.99, drawing: 'three', scale: 1.02, microwaveSafe: true },
  { id: 'tray5', name: '5-compartment meal tray', use: 'Schools, cafeterias and catering', type: 'plate', size: 'About 11 × 8.5 in, 1.4 in deep', perPack: 50, perCase: 500, price: 9.99, drawing: 'tray', scale: 1, microwaveSafe: true },
  { id: 'thali9', name: '9-compartment thali plate', use: 'A full thali on one plate', type: 'plate', size: '', perPack: 50, perCase: 200, price: 29.99, drawing: 'thali', scale: 1.08, microwaveSafe: true, page: 'thali-plates' },
  { id: 'b4', name: '4 oz bowl', use: 'Dips, chutneys and tastings', type: 'bowl', size: '', perPack: 0, perCase: 0, price: 0, drawing: 'bowl', scale: 0.62, microwaveSafe: true, available: false },
  { id: 'b6', name: '6 oz bowl', use: 'Desserts and small sides', type: 'bowl', size: 'About 4.5 in across, 2 in deep', perPack: 0, perCase: 1000, price: 0, drawing: 'bowl', scale: 0.72, microwaveSafe: true, available: false },
  { id: 'b8', name: '8 oz bowl', use: 'Sides, snacks and salads', type: 'bowl', size: 'About 5.5 in across, 1.2 in deep', perPack: 100, perCase: 1000, price: 7.49, drawing: 'bowl', scale: 0.8, microwaveSafe: true },
  { id: 'b12', name: '12 oz bowl', use: 'Soup, cereal and curries', type: 'bowl', size: 'About 5.9 in across, 1.5 in deep', perPack: 100, perCase: 1000, price: 9.49, drawing: 'bowl', scale: 0.98, microwaveSafe: true },
  { id: 'cup8', name: '8 oz ripple cup', use: 'Paper cup for tea and small coffees', type: 'cup', size: 'About 3.1 in wide, 3.6 in tall', perPack: 100, perCase: 500, price: 9.99, drawing: 'cup', scale: 0.76, microwaveSafe: false, available: false },
  { id: 'cup12', name: '12 oz ripple cup', use: 'Paper cup for everyday coffee', type: 'cup', size: 'About 3.5 in wide, 4.3 in tall', perPack: 100, perCase: 500, price: 11.99, drawing: 'cup', scale: 0.9, microwaveSafe: false },
  { id: 'cup16', name: '16 oz ripple cup', use: 'Paper cup for large hot drinks', type: 'cup', size: 'About 3.5 in wide, 5.4 in tall', perPack: 100, perCase: 500, price: 13.99, drawing: 'cup', scale: 1.04, microwaveSafe: false, available: false },
  { id: 'c66', name: '6 × 6 in clamshell', use: 'Burgers and snacks', type: 'clam', size: '', perPack: 50, perCase: 500, price: 10.99, drawing: 'box', scale: 0.78, microwaveSafe: false },
  { id: 'c69', name: '6 × 9 in clamshell', use: 'Sandwiches, wraps and fries', type: 'clam', size: '', perPack: 50, perCase: 200, price: 16.99, drawing: 'longbox', scale: 1, microwaveSafe: false },
  { id: 'c88', name: '8 × 8 in clamshell', use: 'Full meals to go', type: 'clam', size: '', perPack: 50, perCase: 200, price: 17.99, drawing: 'box', scale: 0.98, microwaveSafe: false },
  { id: 'c99', name: '9 × 9 in clamshell', use: 'Large meals to go', type: 'clam', size: '', perPack: 50, perCase: 200, price: 19.49, drawing: 'box', scale: 1.1, microwaveSafe: false }
];
if (typeof module !== 'undefined') module.exports = { SITE, PRODUCTS, DELIVERY, TAX_PERCENT };
