import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, PenTool, Palette, CheckCircle2, Package, Zap, BadgeDollarSign, ShieldCheck, Rocket, Medal } from "lucide-react";
import Marquee from "../components/Marquee.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import ProductCard from "../components/ProductCard.jsx";
import ProductModal from "../components/ProductModal.jsx";
import { isSpecial } from "../components/Price.jsx";
import { useProducts, useGallery } from "../lib/store.js";
import { href } from "../lib/router.js";
import { SHOW_PRICES } from "../config.js";

const SERVICES = [
  {
    cat: "Embroidery",
    title: "Embroidery",
    line: "Premium stitch quality for a lasting impression.",
    img: "/images/embroidery-aprons.jpg",
    bg: "bg-bone text-ink",
    items: ["Corporate uniforms & golf shirts", "Caps, bucket hats & school wear", "Workwear, jackets & hoodies", "Towels & promotional textiles"],
    ticks: ["Clean finishing", "Durable thread colours", "Bulk & small orders"],
  },
  {
    cat: "DTF Prints",
    title: "DTF Printing",
    line: "Vibrant. Flexible. Long-lasting prints.",
    img: "/images/crew-neon-set.jpg",
    bg: "bg-sun text-ink",
    items: ["Custom T-shirts & event merch", "Streetwear brands & sportswear", "Promotional clothing", "Small business branding"],
    ticks: ["Full-colour designs", "No cracking or peeling", "Cotton & polyester"],
  },
  {
    cat: "Corporate Gifts",
    title: "Corporate Gift Branding",
    line: "Make your brand unforgettable.",
    img: "/images/gift-mug.jpg",
    bg: "bg-coal text-bone",
    items: ["Mugs, water bottles, notebooks", "Pens & office supplies", "Gift sets & conference merch", "Event giveaways"],
    ticks: ["Professional finishing", "Custom packaging", "Bulk discounts"],
  },
];

const WHY = [
  [Medal, "Rooted in excellence", "Every stitch and print is checked against a high standard."],
  [BadgeDollarSign, "Affordable & competitive", "Premium finish without the premium agency price tag."],
  [Zap, "Fast turnaround", "Orders move quickly. Deadlines and events matter to us."],
  [ShieldCheck, "Quality control on every order", "Checked before it leaves our hands. No exceptions."],
  [Rocket, "Made for startups & corporates", "From 10 tees for a launch to uniforms for a whole company."],
];

const STEPS = [
  { icon: PenTool, t: "Send us your idea", d: "Logo, artwork, quantities and garments — through the form or on WhatsApp." },
  { icon: Palette, t: "We prepare your artwork", d: "You get a clear quote and a mock-up of placement, size and colours." },
  { icon: CheckCircle2, t: "You approve", d: "Tweak anything until it’s right. Nothing is produced before you say so." },
  { icon: Package, t: "Branded & delivered", d: "Embroidered or printed, quality-checked, then collected or delivered." },
];

const WHO = ["Businesses", "Schools", "Events", "Startups", "Streetwear brands", "Clubs & teams", "Restaurants & lounges", "Workshops"];
const CLIENTS = ["Ndalo Risk Management", "Kutluwano Investment", "Nthome Express Couriers", "BLOM", "What About Us Events", "BareBody Skincare", "Genysis Lounge", "124 Automotive", "Daks of Mamelodi", "Bingo Plug"];

export default function Home() {
  const [open, setOpen] = useState(null);
  const { products } = useProducts();
  const { items: gallery } = useGallery();
  const featured = products.filter((p) => p.featured);
  const specials = products.filter(isSpecial);

  return (
    <main>
      {/* ───────── HERO (lime) */}
      <section className="relative isolate overflow-hidden bg-sun pt-[72px] text-ink">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12]"
          style={{ backgroundImage: "radial-gradient(#0b0b0b 1.4px, transparent 1.4px)", backgroundSize: "22px 22px" }}
        />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-20 pt-12 md:px-8 md:pt-16 lg:min-h-[calc(100vh-72px)] lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="reveal eyebrow inline-block bg-ink px-3 py-1.5 text-sun">Embroidery · DTF · Corporate gifts</p>
            <h1 className="reveal mt-6 font-display text-[clamp(3.4rem,10.5vw,8.4rem)] font-extrabold leading-[0.86] tracking-tighter" data-d="1">
              Branding
              <br />
              <span className="relative inline-block">
                perfec<span className="italic">t</span>ion!
                <svg aria-hidden="true" viewBox="0 0 400 22" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-3 w-full md:h-4">
                  <path d="M3 14 C 60 2, 120 22, 200 10 S 340 4, 397 12" fill="none" stroke="#0b0b0b" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="reveal mt-9 max-w-md text-base font-medium leading-relaxed text-ink/80 md:text-lg" data-d="2">
              We don’t just brand products, <strong>we build identities.</strong> Clean, durable, professional
              embroidery and prints for businesses, schools, events and streetwear brands.
            </p>
            <div className="reveal mt-10 flex flex-wrap gap-4" data-d="3">
              <a href={href("custom")} className="btn bg-ink text-sun">
                Get a quote <ArrowRight size={17} />
              </a>
              <a href={href("collections")} className="btn bg-white text-ink">
                Browse products
              </a>
            </div>
          </div>

          {/* Sticker collage */}
          <div className="relative mx-auto h-[440px] w-full max-w-[540px] md:h-[600px]">
            <figure className="floaty sticker absolute left-[2%] top-[4%] w-[50%] overflow-hidden rounded-xl bg-white" style={{ "--r": "-5deg" }}>
              <img src="/images/crew-neon-set.jpg" alt="Neon DTF-printed crew tees" className="aspect-[4/3] w-full object-cover" />
            </figure>
            <figure className="floaty sticker absolute right-0 top-0 w-[44%] overflow-hidden rounded-xl bg-white" style={{ "--r": "4deg", animationDelay: "-2s" }}>
              <img src="/images/embroidery-aprons.jpg" alt="Gold embroidery on black aprons" className="aspect-[3/4] w-full object-cover" />
            </figure>
            <figure className="floaty sticker absolute bottom-[3%] right-[6%] w-[48%] overflow-hidden rounded-xl bg-white" style={{ "--r": "-3deg", animationDelay: "-4s" }}>
              <img src="/images/dtf-daks.jpg" alt="Daks of Mamelodi DTF print tee" className="aspect-[3/4] w-full object-cover" />
            </figure>
            <figure className="floaty sticker absolute bottom-0 left-0 w-[36%] overflow-hidden rounded-xl bg-white" style={{ "--r": "6deg", animationDelay: "-1s" }}>
              <img src="/images/embroidery-hoop-mrs.jpg" alt="Script embroidery in a hoop" className="aspect-square w-full object-cover" />
            </figure>
            <div className="absolute left-[38%] top-[47%] grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 rotate-[-10deg] place-items-center rounded-full bg-ink text-center font-display text-[0.62rem] font-extrabold uppercase leading-tight tracking-wider text-sun shadow-xl md:h-28 md:w-28">
              Fast
              <br />
              turn-
              <br />
              around
            </div>
          </div>
        </div>
      </section>

      {/* ───────── MARQUEE */}
      <div className="border-y-2 border-ink bg-ink py-4 text-sun">
        <Marquee items={["Embroidery", "DTF printing", "Corporate gifts", "Uniforms", "Streetwear", "Events", "Branding perfection"]} />
      </div>

      {/* ───────── SERVICES */}
      <section className="dark-section mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionHeading eyebrow="What we do" title="Three ways to wear your brand." />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <article key={s.title} data-d={i + 1} className={`reveal sticker-sun flex flex-col overflow-hidden rounded-2xl ${s.bg}`}>
              <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-ink">
                <img src={s.img} alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <h3 className="font-display text-3xl font-extrabold leading-none">{s.title}</h3>
                <p className="mt-2 text-sm font-semibold opacity-80">{s.line}</p>
                <ul className="mt-5 space-y-2 text-sm">
                  {s.items.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <ArrowRight size={15} className="mt-0.5 shrink-0" /> {t}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.ticks.map((t) => (
                    <li key={t} className="inline-flex items-center gap-1 rounded border-2 border-current px-2 py-1 text-[0.66rem] font-extrabold uppercase tracking-wider">
                      <Check size={12} /> {t}
                    </li>
                  ))}
                </ul>
                <a href={href(`collections?cat=${encodeURIComponent(s.cat)}`)} className="mt-7 inline-flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-wider underline decoration-2 underline-offset-4">
                  See products <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ───────── FEATURED */}
      <section className="border-t border-white/10 bg-coal py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Popular" title="Most asked for." intro="Tap any item for details, then add it to your quote basket." />
            <a href={href("collections")} className="reveal btn-ghost">
              All products <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="no-scrollbar mx-auto mt-14 flex max-w-7xl snap-x gap-5 overflow-x-auto px-5 pb-4 md:gap-7 md:px-8">
          {featured.map((p, i) => (
            <div key={p.id} className="w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-[26%]">
              <ProductCard p={p} onOpen={setOpen} delay={(i % 3) + 1} />
            </div>
          ))}
        </div>
      </section>

      {/* ───────── SPECIALS */}
      {SHOW_PRICES && specials.length > 0 && (
        <section className="border-t border-white/10 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Specials" title="Priced to move." />
              <a href={href("collections?cat=Specials")} className="reveal btn-ghost">
                All specials <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="no-scrollbar mx-auto mt-12 flex max-w-7xl snap-x gap-5 overflow-x-auto px-5 pb-4 md:gap-7 md:px-8">
            {specials.map((p, i) => (
              <div key={p.id} className="w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-[26%]">
                <ProductCard p={p} onOpen={setOpen} delay={(i % 3) + 1} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ───────── WHY STEEZY (light) */}
      <section className="bg-bone py-24 text-ink md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="reveal">
            <SectionHeading light eyebrow="Why Steezy" title="Excellence is crafted, not printed." />
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink/70">
              With a strong focus on precision, vibrant finishes and fast turnaround, we make sure every
              product reflects your brand’s identity with confidence.
            </p>
            <div className="sticker mt-10 overflow-hidden rounded-xl">
              <img src="/images/dtf-bingo-plug.jpg" alt="Full-colour DTF print on a cream tee" loading="lazy" className="aspect-[4/3] w-full object-cover" />
            </div>
          </div>
          <ul className="grid gap-4">
            {WHY.map(([Icon, t, d], i) => (
              <li key={t} data-d={i % 3} className="reveal flex items-start gap-5 rounded-xl border-2 border-ink bg-white p-5 shadow-[5px_5px_0_0_#0b0b0b] md:p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-sun text-ink ring-2 ring-ink">
                  <Icon size={22} />
                </span>
                <span>
                  <span className="block font-display text-xl font-extrabold leading-tight">{t}</span>
                  <span className="mt-1 block text-sm text-ink/65">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── WHO WE SERVE */}
      <section className="border-y-2 border-ink bg-sun py-16 text-ink md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="reveal eyebrow">Perfect for</p>
          <div className="reveal mt-6 flex flex-wrap gap-3" data-d="1">
            {WHO.map((w) => (
              <span key={w} className="rounded-lg border-2 border-ink bg-white px-4 py-2 font-display text-lg font-extrabold shadow-[3px_3px_0_0_#0b0b0b] md:text-2xl">
                {w}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── PROCESS */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionHeading eyebrow="How it works" title="From idea to branded." />
        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, t, d }, i) => (
            <li key={t} data-d={i % 4} className="reveal rounded-2xl border-2 border-white/20 bg-white/[0.03] p-7 transition hover:border-sun">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-lg bg-sun text-ink">
                  <Icon size={20} />
                </span>
                <span className="font-display text-5xl font-extrabold text-white/10">0{i + 1}</span>
              </div>
              <h3 className="mt-8 font-display text-xl font-bold">{t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-bone/60">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────── PORTFOLIO PREVIEW */}
      <section className="border-t border-white/10 bg-coal py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Portfolio" title="Work we’re proud of." />
            <a href={href("lookbook")} className="reveal btn-ghost">
              Full portfolio <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {gallery.slice(0, 8).map((l, i) => (
              <a key={l.id} href={href("lookbook")} data-d={i % 4} className="reveal group relative block aspect-square overflow-hidden rounded-xl border-2 border-white/15 bg-black">
                <img src={l.src} alt={l.caption} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-16 border-y border-white/10 py-6">
          <Marquee outline items={CLIENTS} />
        </div>
      </section>

      {/* ───────── CTA */}
      <section className="bg-sun py-24 text-ink md:py-32">
        <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
          <h2 className="reveal font-display text-5xl font-extrabold leading-[0.92] tracking-tighter md:text-8xl">
            Ready to brand
            <br />
            like you mean it?
          </h2>
          <p className="reveal mx-auto mt-7 max-w-lg text-base font-medium text-ink/75 md:text-lg" data-d="1">
            Tell us what you need. We’ll come back with a clear quote and a mock-up.
          </p>
          <div className="reveal mt-10 flex flex-wrap justify-center gap-4" data-d="2">
            <a href={href("custom")} className="btn bg-ink text-sun">
              Start a custom order <ArrowRight size={17} />
            </a>
            <a href={href("contact")} className="btn bg-white text-ink">
              Contact us
            </a>
          </div>
        </div>
      </section>

      {open && <ProductModal p={open} onClose={() => setOpen(null)} />}
    </main>
  );
}
