import React from "react";
import { Store, Truck, PackageCheck } from "lucide-react";
import { DELIVERY_METHODS, DELIVERY_NOTE } from "../lib/delivery.js";

const ICONS = { collect: Store, courier: Truck, own: PackageCheck };

// light = for the cream form cards (custom order); default = dark drawer.
export default function DeliveryOptions({ value, onChange, light = false }) {
  const set = (k, v) => onChange({ ...value, [k]: v });
  const field = light ? "field-light" : "field";
  const sub = light ? "text-ink/55" : "text-bone/50";
  return (
    <fieldset>
      <legend className={`text-xs font-bold uppercase tracking-widest ${light ? "text-ink/50" : "text-bone/50"}`}>
        Delivery
      </legend>
      <div className="mt-3 grid gap-2">
        {DELIVERY_METHODS.map((m) => {
          const Icon = ICONS[m.id];
          const on = value.method === m.id;
          return (
            <button
              type="button"
              key={m.id}
              onClick={() => set("method", m.id)}
              aria-pressed={on}
              className={`flex items-center gap-3 rounded-lg border-2 p-3 text-left transition ${
                on
                  ? light
                    ? "border-ink bg-sun/40"
                    : "border-sun bg-sun/10"
                  : light
                    ? "border-ink/15 hover:border-ink/50"
                    : "border-white/15 hover:border-white/40"
              }`}
            >
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-md ${on ? "bg-sun text-ink" : light ? "bg-ink/5" : "bg-white/10"}`}>
                <Icon size={17} />
              </span>
              <span>
                <span className="block text-sm font-bold">{m.label}</span>
                <span className={`block text-xs ${sub}`}>{m.sub}</span>
              </span>
            </button>
          );
        })}
      </div>

      {value.method === "courier" && (
        <div className="mt-3 grid gap-3">
          <input required value={value.address} onChange={(e) => set("address", e.target.value)} placeholder="Street address *" autoComplete="street-address" className={field} />
          <div className="grid grid-cols-[1fr_7rem] gap-3">
            <input required value={value.city} onChange={(e) => set("city", e.target.value)} placeholder="Suburb / city *" autoComplete="address-level2" className={field} />
            <input value={value.postal} onChange={(e) => set("postal", e.target.value)} placeholder="Code" inputMode="numeric" autoComplete="postal-code" className={field} />
          </div>
          <p className={`text-xs leading-relaxed ${sub}`}>{DELIVERY_NOTE}</p>
        </div>
      )}
    </fieldset>
  );
}
