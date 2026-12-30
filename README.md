# captain-planet-website

Static website for Captain Planet LLC: bagasse plates, bowls and clamshells, plus paper ripple cups. There is no build step.

- `products.js`: contact details and products. This is the only file to edit for everyday changes.
- `index.html`: page text and sections
- `catalogue.html`: sends old catalogue links to the products on the home page
- `site.js`: product tiles, contact links, comparison table and the "Who we supply" suggestions
- `style.css`: design
- `fonts/`: self-hosted fonts and their licenses

Open `index.html` in a browser to preview it.

## Online ordering is off

Hardik turned online ordering off on 2026-12-29. The order list, Add buttons, quantities, subtotal and order form were removed in one pull request, "Turn off online ordering". To bring them back, revert that pull request. The last version with ordering is commit `3423590`.

## Before launch

- [x] Add the real products and retail prices
- [x] Plates, trays and bowls are microwave safe, per the manufacturer's website. Clamshells are not confirmed, so they carry no label.
- [ ] Set the price and pack size for the 4 oz and 6 oz bowls (they show "Ask for price" until then)
- [ ] Get PFAS and compostability certificates for the items sold
- [ ] Confirm the thali plate width; the manufacturer's sources disagree, so it is hidden
- [ ] Measure the clamshells, which come from a different maker than the plates and bowls, and confirm they are microwave safe and PFAS-free
- [x] Ripple cups are paper, per the supplier catalog
- [x] Use captainplanetllc.com in the page tags, `404.html`, `robots.txt` and `sitemap.xml`

## Hosting

Cloudflare publishes the top folder of `main` at https://captainplanetllc.com as the Worker `captainplanetllc`, with no build step. Settings are in `wrangler.jsonc`, and `.assetsignore` lists files that stay off the public site. The domain is registered at Porkbun; its DNS records are in Cloudflare.

Keep GitHub Pages turned on for now: a short script at the top of `index.html` sends visitors from the old GitHub Pages address to the new one.
