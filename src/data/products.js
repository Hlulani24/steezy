// Catalogue for Steezy. Photos are real client work (embroidery + DTF prints).
// status: "core"    = real photo of Steezy work
//         "concept" = illustrated placeholder tile (shows a small "Photo coming soon" tag)
// ALL PRICES BELOW ARE DUMMY DEMO PRICES (ZAR). Replace them from the admin panel before going live.
// The site takes enquiries and quotes, not payments.

const img = (n) => `/images/${n}.jpg`;

// Categories a product can belong to (the "All" / "Specials" filters are added by the site).
export const PRODUCT_CATEGORIES = ["DTF Prints", "Embroidery", "Corporate Gifts", "Caps & Accessories"];

export const CATEGORIES = ["All", ...PRODUCT_CATEGORIES];

const RAW = [
  // ───────── DTF Prints
  {
    id: "neon-crew-tee",
    name: "Neon Crew Tee",
    cat: "DTF Prints",
    status: "core",
    featured: true,
    blurb: "High-vis neon print on black, with optional name on the sleeve. Perfect for crews, events and site teams.",
    images: [
      { src: img("crew-neon-set"), label: "Crew set" },
      { src: img("crew-neon-name"), label: "With name print" },
    ],
  },
  {
    id: "custom-dtf-tee",
    name: "Custom DTF Tee",
    cat: "DTF Prints",
    status: "core",
    featured: true,
    blurb: "Full-colour, detailed artwork printed on cotton or polyester. No cracking, no peeling, strong colour.",
    images: [
      { src: img("dtf-bingo-plug"), label: "Cream · Full colour" },
      { src: img("dtf-bp-cracked"), label: "Distressed logo" },
    ],
  },
  {
    id: "streetwear-statement-tee",
    name: "Streetwear Statement Tee",
    cat: "DTF Prints",
    status: "core",
    featured: true,
    blurb: "Big-type back print on a heavyweight tee. Built for streetwear labels launching their first drop.",
    images: [{ src: img("dtf-daks"), label: "Cream · Black print" }],
  },
  {
    id: "illustrated-graphic-tee",
    name: "Illustrated Graphic Tee",
    cat: "DTF Prints",
    status: "core",
    blurb: "Detailed illustrated artwork, printed sharp on white or black tees.",
    images: [{ src: img("dtf-helmet-pistons"), label: "White & black" }],
  },
  {
    id: "club-crest-tee",
    name: "Car Club Print Tee",
    cat: "DTF Prints",
    status: "core",
    blurb: "Line-art club or brand crest on white, with a matching handle print on black. Great for clubs and workshops.",
    images: [
      { src: img("auto-golf-tees"), label: "Pair" },
      { src: img("auto-124-print"), label: "Print close-up" },
      { src: img("auto-124-black"), label: "Black tee" },
    ],
  },
  // ───────── Embroidery
  {
    id: "crest-embroidered-shirt",
    name: "Crest Embroidered Shirt",
    cat: "Embroidery",
    status: "core",
    featured: true,
    blurb: "Full-crest embroidery for schools, clubs and companies. Clean finishing and durable thread colours.",
    images: [{ src: img("embroidery-crest-machine"), label: "Navy" }],
  },
  {
    id: "embroidered-aprons",
    name: "Embroidered Apron",
    cat: "Embroidery",
    status: "core",
    featured: true,
    blurb: "Gold-thread logo embroidery on black aprons. Restaurants, lounges, salons and workshops.",
    images: [{ src: img("embroidery-aprons"), label: "Black · Gold thread" }],
  },
  {
    id: "keepsake-embroidery",
    name: "Personalised Embroidery",
    cat: "Embroidery",
    status: "core",
    blurb: "Names, wedding and event wording stitched in script lettering. Small orders welcome.",
    images: [{ src: img("embroidery-hoop-mrs"), label: "Orange script" }],
  },
  {
    id: "corporate-golf-shirt",
    name: "Corporate Golf Shirt",
    cat: "Embroidery",
    status: "concept",
    featured: true,
    blurb: "Quality golf shirt with your logo embroidered on the chest. The go-to corporate uniform.",
    images: [{ src: img("gift-polo"), label: "Golf shirt" }],
  },
  {
    id: "branded-hoodie",
    name: "Branded Hoodie & Jacket",
    cat: "Embroidery",
    status: "concept",
    blurb: "Heavyweight hoodies and jackets with embroidered chest or sleeve logo.",
    images: [{ src: img("gift-hoodie"), label: "Black" }],
  },
  {
    id: "branded-towel",
    name: "Embroidered Towel",
    cat: "Embroidery",
    status: "concept",
    blurb: "Gym, spa and promotional towels with a stitched logo band.",
    images: [{ src: img("gift-towel"), label: "White" }],
  },
  // ───────── Corporate Gifts
  {
    id: "branded-mug",
    name: "Branded Mug",
    cat: "Corporate Gifts",
    status: "concept",
    featured: true,
    blurb: "Durable printed mugs with your logo or message. Custom packaging available.",
    images: [{ src: img("gift-mug"), label: "Black" }],
  },
  {
    id: "branded-bottle",
    name: "Branded Water Bottle",
    cat: "Corporate Gifts",
    status: "concept",
    blurb: "Steel and sports bottles, laser or print branded. Event giveaways and staff gifts.",
    images: [{ src: img("gift-bottle"), label: "Lime" }],
  },
  {
    id: "branded-diary",
    name: "Branded Notebook & Diary",
    cat: "Corporate Gifts",
    status: "concept",
    blurb: "Notebooks and diaries with your logo on the cover. Ideal for conferences and year-end gifts.",
    images: [{ src: img("gift-notebook"), label: "Black" }],
  },
  {
    id: "branded-pens",
    name: "Branded Pens & Office",
    cat: "Corporate Gifts",
    status: "concept",
    blurb: "Pens and desk supplies printed with your brand. Sold in bulk packs.",
    images: [{ src: img("gift-pens"), label: "Mixed" }],
  },
  {
    id: "corporate-gift-set",
    name: "Corporate Gift Set",
    cat: "Corporate Gifts",
    status: "concept",
    blurb: "A curated, branded gift box: mix and match items with custom packaging.",
    images: [{ src: img("gift-gift"), label: "Gift box" }],
  },
  {
    id: "branded-lanyard",
    name: "Lanyards & ID Holders",
    cat: "Corporate Gifts",
    status: "concept",
    blurb: "Full-colour lanyards and card holders for conferences, offices and schools.",
    images: [{ src: img("gift-lanyard"), label: "Lime" }],
  },
  // ───────── Caps & Accessories
  {
    id: "branded-cap",
    name: "Caps & Bucket Hats",
    cat: "Caps & Accessories",
    status: "concept",
    blurb: "Structured caps and bucket hats with flat or 3D embroidery.",
    images: [{ src: img("gift-cap"), label: "Black" }],
  },
];

// Dummy prices: [price, salePrice?]. A salePrice below price shows as a "Special".
const PRICING = {
  "neon-crew-tee": [190, 160],
  "custom-dtf-tee": [180],
  "streetwear-statement-tee": [220],
  "illustrated-graphic-tee": [210],
  "club-crest-tee": [200],
  "crest-embroidered-shirt": [280],
  "embroidered-aprons": [240],
  "keepsake-embroidery": [150],
  "corporate-golf-shirt": [260],
  "branded-hoodie": [450, 399],
  "branded-towel": [140],
  "branded-mug": [85],
  "branded-bottle": [120],
  "branded-diary": [95],
  "branded-pens": [35],
  "corporate-gift-set": [350],
  "branded-lanyard": [25],
  "branded-cap": [120],
};

// Starting catalogue (used when no database is connected, and as the starter data for it).
export const SEED_PRODUCTS = RAW.map((p, i) => ({
  ...p,
  price: PRICING[p.id]?.[0] ?? null,
  salePrice: PRICING[p.id]?.[1] ?? null,
  visible: true,
  sort: i,
}));

// Photos for the portfolio / lookbook page (src, caption, wide = wider crop).
export const LOOKBOOK = [
  { src: img("crew-neon-set"), caption: "Crew tees · neon DTF", wide: true },
  { src: img("embroidery-aprons"), caption: "Genysis Lounge · gold embroidery" },
  { src: img("dtf-daks"), caption: "Daks of Mamelodi · DTF print" },
  { src: img("embroidery-hoop-mrs"), caption: "Personalised script embroidery" },
  { src: img("auto-golf-tees"), caption: "124 Automotive · line-art tees" },
  { src: img("dtf-bingo-plug"), caption: "Bingo Plug · full-colour DTF" },
  { src: img("embroidery-crest-machine"), caption: "Crest embroidery, live on the machine", wide: true },
  { src: img("dtf-helmet-pistons"), caption: "Illustrated graphic tees" },
  { src: img("crew-neon-name"), caption: "Crew tee with name print" },
  { src: img("dtf-bp-cracked"), caption: "Distressed team logo" },
  { src: img("auto-124-print"), caption: "124 Automotive · print detail" },
  { src: img("auto-124-black"), caption: "124_Autos · black tee" },
];
