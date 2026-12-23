// ---------------------------------------------------------------
// EDIT THIS FILE to change contact details, products and prices.
// Keep the quotes and commas as they are.
// ---------------------------------------------------------------
const SITE = {
  email: 'captainplanetllc.mi@gmail.com',
  phone: '+1 (734) 772-3655'
};

// type:          plate, bowl, cup or clam
// price:         retail price for one pack, before tax
// drawing:       plate, three, tray, thali, bowl, cup, box (square) or longbox
// scale:         how large the drawing appears (about 0.7 to 1.1)
// microwaveSafe: true only if your supplier confirms it for that item
// tile:          'big' or 'wide' gives a larger tile in the full range.
//                With 14 products, one big and three wide tiles fill the grid evenly.
// id:            any short unique name
const PRODUCTS = [
  { id: 'p9', name: '9 in round plate', use: 'Everyday meals and buffets', type: 'plate', perPack: 50, price: 6.49, drawing: 'plate', scale: 0.95, microwaveSafe: true, tile: 'big' },
  { id: 'p10', name: '10 in round plate', use: 'Full dinners', type: 'plate', perPack: 50, price: 7.49, drawing: 'plate', scale: 1.05, microwaveSafe: true },
  { id: 'p10c', name: '10 in 3-compartment plate', use: 'Keeps mains and sides apart', type: 'plate', perPack: 50, price: 6.99, drawing: 'three', scale: 1.02, microwaveSafe: true },
  { id: 'tray5', name: '5-compartment meal tray', use: 'Schools, cafeterias and catering', type: 'plate', perPack: 50, price: 9.99, drawing: 'tray', scale: 1, microwaveSafe: true },
  { id: 'thali9', name: '9-compartment thali plate', use: 'A full thali on one plate', type: 'plate', perPack: 50, price: 29.99, drawing: 'thali', scale: 1.08, microwaveSafe: true, tile: 'wide' },
  { id: 'b8', name: '8 oz bowl', use: 'Sides, dips and desserts', type: 'bowl', perPack: 100, price: 7.49, drawing: 'bowl', scale: 0.8, microwaveSafe: true },
  { id: 'b12', name: '12 oz bowl', use: 'Soup, cereal and curries', type: 'bowl', perPack: 100, price: 9.49, drawing: 'bowl', scale: 0.98, microwaveSafe: true },
  { id: 'cup8', name: '8 oz ripple cup', use: 'Tea and small coffees', type: 'cup', perPack: 100, price: 9.99, drawing: 'cup', scale: 0.76, microwaveSafe: false },
  { id: 'cup12', name: '12 oz ripple cup', use: 'Everyday coffee', type: 'cup', perPack: 100, price: 11.99, drawing: 'cup', scale: 0.9, microwaveSafe: false },
  { id: 'cup16', name: '16 oz ripple cup', use: 'Large hot drinks', type: 'cup', perPack: 100, price: 13.99, drawing: 'cup', scale: 1.04, microwaveSafe: false, tile: 'wide' },
  { id: 'c66', name: '6 × 6 in clamshell', use: 'Burgers and snacks', type: 'clam', perPack: 50, price: 10.99, drawing: 'box', scale: 0.78, microwaveSafe: true },
  { id: 'c69', name: '6 × 9 in clamshell', use: 'Sandwiches, wraps and fries', type: 'clam', perPack: 50, price: 16.99, drawing: 'longbox', scale: 1, microwaveSafe: true, tile: 'wide' },
  { id: 'c88', name: '8 × 8 in clamshell', use: 'Full meals to go', type: 'clam', perPack: 50, price: 17.99, drawing: 'box', scale: 0.98, microwaveSafe: true },
  { id: 'c99', name: '9 × 9 in clamshell', use: 'Large meals to go', type: 'clam', perPack: 50, price: 19.49, drawing: 'box', scale: 1.1, microwaveSafe: true }
];
