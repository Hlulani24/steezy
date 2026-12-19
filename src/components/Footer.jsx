import React from "react";
import { Phone, Mail, MessageCircle, Instagram, Facebook } from "lucide-react";
import { href } from "../lib/router.js";
import { BRAND, PHONES, EMAIL, SOCIALS, waLink } from "../config.js";

export default function Footer() {
  return (
    <footer className="bg-ink">
      <div className="bg-sun py-5 text-ink">
        <p className="mx-auto max-w-7xl px-5 font-display text-lg font-extrabold uppercase tracking-wide md:px-8 md:text-2xl">
          “We don’t just brand products, we build identities.”
        </p>
      </div>
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-14 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <img src="/images/logo-white.png" alt={BRAND.name} className="h-9 w-auto" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-bone/60">
              Branding and apparel customisation: embroidery, DTF printing and corporate gift branding.
              {" "}{BRAND.tagline}
            </p>
          </div>

          <div>
            <h4 className="eyebrow text-sun">Explore</h4>
            <ul className="mt-5 space-y-3 text-sm text-bone/70">
              {[
                ["collections", "Products"],
                ["lookbook", "Portfolio"],
                ["custom", "Custom orders"],
                ["about", "About us"],
                ["contact", "Contact"],
              ].map(([to, label]) => (
                <li key={to}>
                  <a href={href(to)} className="transition-colors hover:text-sun">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="eyebrow text-sun">Services</h4>
            <ul className="mt-5 space-y-3 text-sm text-bone/70">
              {["Embroidery", "DTF Prints", "Corporate Gifts", "Caps & Accessories"].map((c) => (
                <li key={c}>
                  <a href={href(`collections?cat=${encodeURIComponent(c)}`)} className="transition-colors hover:text-sun">{c}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="eyebrow text-sun">Talk to us</h4>
            <ul className="mt-5 space-y-3 text-sm text-bone/70">
              {PHONES.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="inline-flex items-center gap-2 hover:text-sun"><Phone size={14} /> {p.display}</a>
                </li>
              ))}
              <li>
                <a href={waLink("Hi STEEZY, I'd like to ask about…")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-sun">
                  <MessageCircle size={14} /> WhatsApp us
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 break-all hover:text-sun"><Mail size={14} className="shrink-0" /> {EMAIL}</a>
              </li>
              {SOCIALS.instagram && (
                <li>
                  <a href={SOCIALS.instagram.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-sun"><Instagram size={14} /> {SOCIALS.instagram.label}</a>
                </li>
              )}
              {SOCIALS.facebook && (
                <li>
                  <a href={SOCIALS.facebook.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-sun"><Facebook size={14} /> {SOCIALS.facebook.label}</a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-bone/40 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Enquiries & custom orders only — no online payments.</span>
            <span>Built by <strong className="font-semibold text-bone/70">Kwangs Digital</strong></span>
            <a href={href("admin")} className="font-semibold text-bone/50 transition hover:text-sun">Staff login</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
