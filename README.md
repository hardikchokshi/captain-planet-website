# captain-planet-website

Static website for Captain Planet LLC: bagasse plates, bowls and clamshells, plus paper ripple cups. There is no build step.

- `products.js`: contact details, delivery rules and products. This is the only file to edit for everyday changes.
- `delivery.js`: checks the customer's ZIP code and order total against the delivery rules in `products.js`
- `worker.mjs`: saves orders. Checks stock, delivery rules and the total again on the server. Test with `node --test`.
- `zips.js`: location of each ZIP code near Canton
- `index.html`: page text and sections
- `thali-plates.html`: the thali plate's own page, for search. It repeats the price, pack size and delivery rules from `products.js`; the tests check that they match.
- `page.js`: menu and live stock on single-product pages
- `catalogue.html`: sends old catalogue links to the products on the home page
- `site.js`: product tiles, order list, comparison table and the "Who we supply" lists
- `style.css`: design
- `fonts/`: self-hosted fonts and their licenses

Open `index.html` in a browser to preview it.

## Before launch

- [x] Add the real products and retail prices
- [x] Plates, trays and bowls are microwave safe. Clamshells are not confirmed, so they carry no label.
- [ ] Set the price and pack size for the 4 oz and 6 oz bowls (they show "Not available right now" while they are not stocked)
- [ ] Get PFAS and compostability certificates for the items sold
- [ ] Confirm the thali plate width; sources disagree, so it is hidden
- [ ] Measure the clamshells, and confirm they are microwave safe and PFAS-free
- [x] Ripple cups are paper
- [x] Use captainplanetllc.com in the page tags, `404.html`, `robots.txt` and `sitemap.xml`

## Orders

**Place order** saves the order in the inventory app, Captain Planet Operations, over a private link between the two Workers. The customer gets an order number and pays by Zelle. Someone then confirms the payment in the app, which takes the items out of stock. Orders beyond the delivery area, and orders with an item whose stock is unknown, are saved as requests and show no payment details.

The product cards follow the inventory: an item is sold out when the app has none left to sell, and not available when it isn't matched to a product there. `available: false` in `products.js` counts only while the app can't be reached or has no count for the item. Prices and pack sizes are not shared, so change them in `products.js` and in the app.

- The Zelle code is in the inventory app's private repository, in `worker/zelle.ts`. The shop receives it only with an order that is ready for payment.
- A new product also needs a line in the inventory app's `app/shop-products.mjs`.
- If saving fails, the page offers a WhatsApp or email message instead. Pull request previews always do this, because they are not linked to the real inventory.
- **Send email** sends the message from the shop to the business inbox through Cloudflare Email Sending (`/api/message` in `worker.mjs`). It works whatever email app the customer has. If it fails, the page says so and offers WhatsApp and the phone number. Previews don't send email, so they always show that.
- Publish the inventory app first. Publishing the shop fails if the app has no `ShopOrders`.

## Hosting

Cloudflare publishes the top folder of `main` at https://captainplanetllc.com as the Worker `captainplanetllc`, with no build step of its own. Settings are in `wrangler.jsonc`, and `.assetsignore` lists files that stay off the public site. The domain is registered at Porkbun; its DNS records are in Cloudflare.

Keep GitHub Pages turned on for now: a short script at the top of `index.html` sends visitors from the old GitHub Pages address to the new one.
