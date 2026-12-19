// Single place to edit brand details. Everything on the site reads from here.

export const BRAND = {
  name: "STEEZY",
  short: "Steezy",
  tagline: "Branding Perfection!",
  legal: "Steezy Branding",
};

// From the company profile.
export const PHONES = [{ display: "063 242 9093", tel: "+27632429093" }];
export const EMAIL = "Info@steezybranding.co.za";

// WhatsApp uses the same number. Change if the client prefers another line.
export const WHATSAPP_NUMBER = "27632429093";

// No social links were supplied. Add them here and they appear in the footer + contact page.
export const SOCIALS = {
  // facebook: { label: "Steezy", url: "https://www.facebook.com/…" },
  // instagram: { label: "@steezy…", url: "https://www.instagram.com/…" },
};

// Shows a small "Photo coming soon" tag on products that don't have a real photo yet.
export const SHOW_CONCEPT_TAGS = true;

// Show prices on the public site. Prices are managed in the admin panel.
// NOTE: current prices are DUMMY demo prices. Replace them in the admin panel before going live.
export const SHOW_PRICES = true;
export const PRICE_NOTE =
  "Prices are per item, from, and indicative. Bulk, team and custom branding orders are quoted individually.";

export function waLink(text = "") {
  const q = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${WHATSAPP_NUMBER}${q}`;
}
