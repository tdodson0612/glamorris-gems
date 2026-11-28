# Glamorris Gems

Website for Glamorris Gems, handmade earrings designed by Lauri Morris.
Built by Dodson Direct Development.

## Files
- `index.html`: home page with prices, shop and about section
- `cart.html`: cart page (any 3 pairs are $18, applied automatically)
- `products.js`: prices and the earring list (the only file to edit when adding earrings)
- `script.js`: shop and cart code
- `styles.css`: the look
- `images/`: earring photos go here

## Adding an earring
1. Put the photo in the `images` folder.
2. Add a line to `PRODUCTS` in `products.js`, like:
   `{ id: "short-name", name: "Design Name", image: "images/photo.jpg", alt: "What the photo shows" }`

## Still to do
- Lauri to confirm or rename the 9 earring names in `products.js`
- Photos of the rest of her earrings, if she wants more in the shop
- Online payment (then set `checkoutReady: true` in `products.js`)
- Contact info, social links and domain
