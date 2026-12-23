// ---------------------------------------------------------------
// EDIT THIS FILE to change contact details and products.
// Keep the quotes and commas as they are.
// ---------------------------------------------------------------
const SITE = {
  email: 'captainplanetllc.mi@gmail.com',      // example: 'sales@yourdomain.com'
  phone: '+1 (734) 772-3655',      // example: '(555) 010-0100'
  sample: true    // change to false once every product below is real
};

// type:          plate, bowl, clam or tray
// drawing:       plate, three, bowl, clam, clam3 or tray
// scale:         how large the drawing appears (about 0.7 to 1.1)
// microwaveSafe: true only if your supplier confirms it for that item
// id:            any short unique name. The ids 'p9' and 'c9' get the two large tiles.
const PRODUCTS = [
  { id: 'p6', name: '6 in side plate', use: 'Cake, snacks and starters', type: 'plate', drawing: 'plate', scale: 0.72, perPack: 50, perCase: 1000, microwaveSafe: true },
  { id: 'p9', name: '9 in dinner plate', use: 'Everyday meals and buffets', type: 'plate', drawing: 'plate', scale: 0.95, perPack: 50, perCase: 500, microwaveSafe: true },
  { id: 'p10', name: '10 in three-section plate', use: 'Keeps mains and sides apart', type: 'plate', drawing: 'three', scale: 1, perPack: 25, perCase: 500, microwaveSafe: true },
  { id: 'b12', name: '12 oz bowl', use: 'Soup, cereal and desserts', type: 'bowl', drawing: 'bowl', scale: 0.8, perPack: 50, perCase: 1000, microwaveSafe: true },
  { id: 'b32', name: '32 oz bowl', use: 'Salads, noodles and rice bowls', type: 'bowl', drawing: 'bowl', scale: 1.08, perPack: 25, perCase: 500, microwaveSafe: true },
  { id: 'c9', name: '9 × 6 in clamshell', use: 'Sandwiches, burgers and fries', type: 'clam', drawing: 'clam', scale: 1, perPack: 25, perCase: 250, microwaveSafe: true },
  { id: 'c8', name: '8 × 8 in three-section box', use: 'Full meals to go', type: 'clam', drawing: 'clam3', scale: 1, perPack: 25, perCase: 200, microwaveSafe: true },
  { id: 't5', name: 'Five-section meal tray', use: 'Canteens, schools and catering', type: 'tray', drawing: 'tray', scale: 1, perPack: 25, perCase: 500, microwaveSafe: true }
];
