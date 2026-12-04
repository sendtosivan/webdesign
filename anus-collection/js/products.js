/* =========================================================
   ANU'S COLLECTION — PRODUCT CATALOGUE
   ---------------------------------------------------------
   To add a product: copy one { ... } block, paste it at the
   end of the list, and change the details.

   id          – any unique number
   name        – product name shown on the card
   category    – small label above the name (e.g. "Anarkali")
   price       – number only, in rupees (1299 shows as ₹1,299)
   images      – list of image paths; the first one is the cover.
                 Put new photos in images/products/full/ and a
                 smaller copy in images/products/thumbs/ with the
                 SAME file name. Only write the file name here.
   sizes       – sizes you have in stock; use [] for free size
   description – one or two short lines
   isNew       – true shows a small "New" tag (optional)

   NOTE: Prices below are placeholders — please replace them
   with your real prices.
   ========================================================= */

const products = [
  {
    id: 1,
    name: "Black Embroidered Yoke Kurti Set",
    category: "Kurti Set",
    price: 1499,
    images: ["black-yoke-kurti-set-1.jpg"],
    sizes: ["S", "M", "L"],
    description: "Flowing black georgette kurti with a hand-worked maroon yoke, leggings and a contrast dupatta."
  },
  {
    id: 2,
    name: "Peter Pan Collar Pleated Dress",
    category: "Dress",
    price: 1299,
    images: ["peter-pan-pleated-dress-1.jpg", "peter-pan-pleated-dress-2.jpg"],
    sizes: ["S", "M", "L", "XL"],
    description: "Soft pleated midi with a pearl-trimmed collar. Available in red, ivory and bottle green.",
    isNew: true
  },
  {
    id: 3,
    name: "Red Star Embroidered Kurti",
    category: "Kurti",
    price: 1199,
    images: ["red-star-embroidered-kurti-1.jpg", "red-star-embroidered-kurti-2.jpg"],
    sizes: ["M"],
    description: "Sweetheart neckline kurti in bright red, scattered with silver star embroidery."
  },
  {
    id: 4,
    name: "Emerald Festive Flare Dress",
    category: "Festive Dress",
    price: 1599,
    images: ["emerald-festive-flare-dress-1.jpg", "emerald-festive-flare-dress-2.jpg"],
    sizes: ["S", "M", "L", "XL"],
    description: "Deep green flared dress with flutter sleeves and wreath motifs — made for the holiday season.",
    isNew: true
  },
  {
    id: 5,
    name: "Ivory Festive Flare Dress",
    category: "Festive Dress",
    price: 1599,
    images: ["ivory-festive-flare-dress-1.jpg", "ivory-festive-flare-dress-2.jpg", "ivory-festive-flare-dress-3.jpg"],
    sizes: ["S", "M", "L", "XL"],
    description: "Ivory flare with red floral embroidery, button placket and soft flutter sleeves.",
    isNew: true
  },
  {
    id: 6,
    name: "Rose & Emerald Ombré Anarkali",
    category: "Anarkali",
    price: 1899,
    images: ["rose-emerald-ombre-anarkali-1.jpg", "rose-emerald-ombre-anarkali-2.jpg"],
    sizes: ["S", "M", "L", "XL"],
    description: "Full-flared georgette anarkali fading from rose pink to emerald, with an embroidered yoke."
  },
  {
    id: 7,
    name: "Crimson & Mocha Ombré Anarkali",
    category: "Anarkali",
    price: 1899,
    images: ["crimson-mocha-ombre-anarkali-1.jpg"],
    sizes: ["S", "M", "L", "XL"],
    description: "Crimson to soft mocha ombré with an intricately embroidered sweetheart yoke."
  },
  {
    id: 8,
    name: "Sage Green Embroidered Anarkali",
    category: "Anarkali",
    price: 1699,
    images: ["sage-embroidered-anarkali-1.jpg", "sage-embroidered-anarkali-2.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Crinkled sage anarkali with a floral thread-work yoke and delicate butis."
  },
  {
    id: 9,
    name: "Red Embroidered Anarkali",
    category: "Anarkali",
    price: 1699,
    images: ["red-embroidered-anarkali-1.jpg", "red-embroidered-anarkali-2.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Rich red crinkle anarkali with golden floral embroidery on the yoke and flare."
  },
  {
    id: 10,
    name: "Blush Pink Embroidered Anarkali",
    category: "Anarkali",
    price: 1699,
    images: ["pink-embroidered-anarkali-1.jpg", "pink-embroidered-anarkali-2.jpg", "pink-embroidered-anarkali-3.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Soft blush anarkali with a pastel embroidered yoke — light, twirly and easy to wear."
  },
  {
    id: 11,
    name: "Ivory Floral Anarkali Set",
    category: "Anarkali Set",
    price: 1999,
    images: ["ivory-floral-anarkali-set-1.jpg"],
    sizes: ["M", "L"],
    description: "Painterly floral print anarkali on ivory, paired with a matching dupatta."
  },
  {
    id: 12,
    name: "Black Anarkali with Dupatta",
    category: "Anarkali Set",
    price: 1899,
    images: ["black-anarkali-dupatta-set-1.jpg"],
    sizes: ["M", "L"],
    description: "Classic black anarkali with sheer sleeves, a gold-embroidered neckline and dupatta."
  },
  {
    id: 13,
    name: "Rust Orange Kurti Set",
    category: "Kurti Set",
    price: 1499,
    images: ["rust-orange-kurti-set-1.jpg"],
    sizes: ["L", "XL"],
    description: "Rust orange straight kurti with a wine embroidered yoke, leggings and dupatta."
  },
  {
    id: 14,
    name: "Fuchsia Check Shirt",
    category: "Shirt",
    price: 899,
    images: ["pink-check-shirt-1.jpg"],
    sizes: ["S", "M", "L", "XL"],
    description: "Relaxed-fit cotton check shirt in fuchsia and white. Roll-up sleeves."
  },
  {
    id: 15,
    name: "Teal Check Shirt",
    category: "Shirt",
    price: 899,
    images: ["teal-check-shirt-1.jpg"],
    sizes: ["S", "M", "L", "XL"],
    description: "Teal and navy check in soft cotton — an easy everyday layer."
  },
  {
    id: 16,
    name: "Ivory Check Shirt",
    category: "Shirt",
    price: 899,
    images: ["ivory-check-shirt-1.jpg"],
    sizes: ["S", "M", "L", "XL"],
    description: "Subtle ivory and blush check with a relaxed, slightly oversized cut."
  },
  {
    id: 17,
    name: "Navy & Red Check Shirt",
    category: "Shirt",
    price: 899,
    images: ["navy-red-check-shirt-1.jpg"],
    sizes: ["S", "M", "L", "XL"],
    description: "Navy, red and white plaid in breathable cotton with button cuffs."
  }
];

/* WhatsApp number with country code, digits only (91 = India). */
const WHATSAPP_NUMBER = "918304033926";
