# Anu's Collection – website

A static, single-page catalogue. No backend or database: upload this whole folder to any web host
(Netlify, Vercel, GitHub Pages, Hostinger, cPanel…) and open `index.html`.

## Folder layout

```
index.html              page structure (header, hero, collection, footer)
css/style.css           custom styles (colours, cards, lightbox, animations)
css/tailwind.css        compiled Tailwind CSS (don't edit by hand)
js/products.js          ← THE PRODUCT LIST – edit this to add/change products
js/main.js              cards, size selection, lightbox, WhatsApp links
images/brand/           logo, favicon, hero photos
images/products/full/   large photos (shown in the lightbox)
images/products/thumbs/ smaller copies (shown on the cards) – same file names
tools/                  Tailwind config, only needed if you change the layout classes
```

## Add a new product

1. Save the photo twice with the same name, for example `green-kurti-1.jpg`:
   - a large version (about 1000 px wide) in `images/products/full/`
   - a small version (about 600 px wide) in `images/products/thumbs/`
2. Open `js/products.js` and copy one product block, then paste it at the end of the list:

```js
  {
    id: 18,
    name: "Green Cotton Kurti",
    category: "Kurti",
    price: 999,
    images: ["green-kurti-1.jpg", "green-kurti-2.jpg"],
    sizes: ["S", "M", "L", "XL"],
    description: "Breezy cotton kurti for everyday wear."
  },
```

- `sizes: []` shows "Free size" and skips size selection.
- Add `isNew: true` to show a small "New" tag.
- The first image is the card cover; hovering on desktop shows the second.

## WhatsApp number

Set at the bottom of `js/products.js`:

```js
const WHATSAPP_NUMBER = "918304033926";
```

Country code + number, digits only. Update the number printed in the footer in `index.html` too.

## Changing layout classes (optional)

The Tailwind CSS is pre-compiled so the page loads fast. If you add new Tailwind classes to
`index.html` or `js/main.js`, rebuild it from this folder:

```
npx tailwindcss@3 -c tools/tailwind.config.js -i tools/input.css -o css/tailwind.css --minify
```

Editing `js/products.js` never needs a rebuild.
