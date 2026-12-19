// Photos bundled in /public/images that the admin can attach to any product.
const names = [
  "dtf-bingo-plug", "dtf-bp-cracked", "dtf-daks", "dtf-helmet-pistons",
  "crew-neon-set", "crew-neon-name", "auto-golf-tees", "auto-124-black", "auto-124-print",
  "embroidery-aprons", "embroidery-crest-machine", "embroidery-hoop-mrs",
  "gift-mug", "gift-bottle", "gift-notebook", "gift-pens", "gift-gift", "gift-lanyard",
  "gift-polo", "gift-hoodie", "gift-cap", "gift-towel",
];

export const IMAGE_LIBRARY = names.map((n) => ({
  src: `/images/${n}.jpg`,
  label: n.replace(/-/g, " "),
}));
