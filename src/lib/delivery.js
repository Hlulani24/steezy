// Delivery / courier options shared by the basket, the custom order form and the admin inbox.

export const DELIVERY_METHODS = [
  { id: "collect", label: "Collect", sub: "Pick up from STEEZY. No fee." },
  { id: "courier", label: "Courier delivery", sub: "We arrange it. Fee quoted when we confirm." },
  { id: "own", label: "My own courier", sub: "You book it, we hand over the parcel." },
];

export const DELIVERY_BLANK = { method: "collect", address: "", city: "", postal: "" };

export const DELIVERY_NOTE =
  "Courier fees depend on parcel size and distance. We confirm the final fee before anything is sent. Delivery is available nationwide.";

export const methodLabel = (id) => DELIVERY_METHODS.find((m) => m.id === id)?.label || "";

// Columns saved on basket_orders / custom_orders.
export function deliveryRow(d) {
  const courier = d.method === "courier";
  return {
    delivery_method: d.method,
    delivery_address: courier ? d.address.trim() || null : null,
    delivery_city: courier ? d.city.trim() || null : null,
    delivery_postal: courier ? d.postal.trim() || null : null,
  };
}

// Human-readable text for WhatsApp / email / admin.
export function deliveryText(d) {
  if (!d || !d.method) return "";
  if (d.method === "courier") {
    const where = [d.address, d.city, d.postal].map((x) => (x || "").trim()).filter(Boolean).join(", ");
    return `Courier delivery${where ? ` to ${where}` : ""}`;
  }
  return methodLabel(d.method);
}

// Same, but from a database row.
export const deliveryTextFromRow = (l) =>
  l.delivery_method
    ? deliveryText({ method: l.delivery_method, address: l.delivery_address, city: l.delivery_city, postal: l.delivery_postal })
    : "";
