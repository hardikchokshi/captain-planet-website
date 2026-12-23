# captain-planet-website

Static website for Captain Planet LLC: bagasse plates, bowls and clamshells, plus paper ripple cups. There is no build step.

- `products.js`: contact details and products. This is the only file to edit for everyday changes.
- `index.html`: page text and sections
- `catalogue.html`: price list, built from `products.js`. Items without a price or pack size are left out. Its header is a copy of the one in `index.html`, so change menu links in both.
- `site.js`: product tiles, order list, comparison table and the "Who we supply" lists
- `style.css`: design
- `fonts/`: self-hosted fonts and their licenses

Open `index.html` in a browser to preview it.

## Before launch

- [x] Add the real products and retail prices
- [x] Bagasse items are microwave safe, per the manufacturer's website
- [ ] Set the price and pack size for the 4 oz and 6 oz bowls (they show "Ask for price" until then)
- [ ] Get PFAS and compostability certificates for the items sold
- [ ] Confirm the 8 × 8 clamshell case count and the thali plate size; the manufacturer's sources disagree, so both are hidden
- [x] Ripple cups are paper, per the supplier catalog
- [ ] If a custom domain is added, update the web addresses in the `<head>` of `index.html`

## Hosting on GitHub Pages

Settings > Pages > Deploy from a branch > `main`, `/ (root)`. A private repository needs a paid GitHub plan for this; a public one is free.
