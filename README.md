# captain-planet-website

Static website for Captain Planet LLC: bagasse plates, bowls, cups and clamshells. There is no build step.

- `products.js`: contact details and products. This is the only file to edit for everyday changes.
- `index.html`: page text and sections
- `site.js`: product tiles, order list, comparison table and the "Who we supply" lists
- `style.css`: design
- `fonts/`: self-hosted fonts and their licenses

Open `index.html` in a browser to preview it.

## Before launch

- [x] Add the real products and retail prices
- [ ] Confirm which items are microwave safe with the supplier
- [ ] Confirm with the supplier whether the ripple cups are microwave safe, and whether they have a lining that affects composting
- [ ] If a custom domain is added, update the web addresses in the `<head>` of `index.html`

## Hosting on GitHub Pages

Settings > Pages > Deploy from a branch > `main`, `/ (root)`. A private repository needs a paid GitHub plan for this; a public one is free.
