# captain-planet-website

Static website for Captain Planet LLC: bagasse plates, bowls and takeaway containers. There is no build step.

- `products.js`: contact details and products. This is the only file to edit for everyday changes.
- `index.html`: page text and sections
- `site.js`: product tiles, order list, comparison table and the "Who we supply" lists
- `style.css`: design
- `fonts/`: self-hosted fonts and their licences

Open `index.html` in a browser to preview it.

## Before launch

- [ ] Replace the sample products in `products.js`, then set `sample: false`
- [ ] Confirm which items are microwave safe with the supplier
- [ ] Confirm the offers in `index.html`: no minimum order for home packs, business samples, volume pricing
- [ ] If a custom domain is added, update the web addresses in the `<head>` of `index.html`

## Hosting on GitHub Pages

Settings > Pages > Deploy from a branch > `main`, `/ (root)`. A private repository needs a paid GitHub plan for this; a public one is free.
