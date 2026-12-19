import React from "react";
import { ArrowRight, Target, Eye, Check } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import { href } from "../lib/router.js";
import { PHONES, EMAIL } from "../config.js";

const WHY = [
  "Rooted in excellence",
  "Affordable & competitive pricing",
  "Fast turnaround times",
  "Quality control on every order",
  "Perfect for startups & corporates",
];

const VALUES = [
  ["Precision", "Clean stitching, sharp edges, accurate colour. The details are the brand."],
  ["Craftsmanship", "Embroidery and DTF done properly, so it lasts through wash after wash."],
  ["Identity first", "We start with who you are, then choose the method that shows it best."],
];

export default function About() {
  return (
    <main className="pt-[72px]">
      <section className="border-b-2 border-ink bg-sun text-ink">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="reveal eyebrow inline-block bg-ink px-3 py-1.5 text-sun">About Steezy</p>
            <h1 className="reveal mt-6 font-display text-5xl font-extrabold leading-[0.9] tracking-tighter md:text-8xl" data-d="1">
              We build
              <br />
              identities.
            </h1>
            <div className="reveal mt-8 max-w-xl space-y-4 text-base font-medium leading-relaxed text-ink/80 md:text-lg" data-d="2">
              <p>
                STEEZY is a branding and apparel customisation company specialising in high-quality
                <strong> embroidery, DTF printing and corporate gift branding.</strong>
              </p>
              <p>
                We provide clean, durable and professional branding solutions for businesses, schools, events,
                startups and streetwear brands. With a strong focus on precision, vibrant finishes and fast
                turnaround, every product reflects your brand’s identity with confidence.
              </p>
            </div>
          </div>
          <div className="reveal sticker relative mx-auto w-full max-w-sm overflow-hidden rounded-xl bg-white" data-d="2" style={{ transform: "rotate(3deg)" }}>
            <img src="/images/embroidery-crest-machine.jpg" alt="Crest embroidery being stitched on the machine" className="aspect-[4/5] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="reveal sticker-sun rounded-2xl bg-bone p-8 text-ink md:p-10">
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-ink text-sun"><Target size={22} /></span>
            <h2 className="mt-6 font-display text-3xl font-extrabold">Our mission</h2>
            <p className="mt-4 leading-relaxed text-ink/75">
              To provide high-quality, affordable and reliable embroidery, DTF printing and corporate branding
              services that empower businesses, entrepreneurs, schools and organisations to represent their
              brands with confidence and excellence.
            </p>
          </div>
          <div className="reveal sticker-sun rounded-2xl bg-sun p-8 text-ink md:p-10" data-d="1">
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-ink text-sun"><Eye size={22} /></span>
            <h2 className="mt-6 font-display text-3xl font-extrabold">Our vision</h2>
            <p className="mt-4 leading-relaxed text-ink/80">
              To become a leader in delivering high-quality and premium embroidery, DTF printing and corporate
              gift branding that competes at the highest professional standards.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-coal py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Why choose Steezy" title="Five reasons clients come back." />
            <ul className="reveal mt-10 space-y-3" data-d="1">
              {WHY.map((w) => (
                <li key={w} className="flex items-center gap-4 border-b border-white/10 pb-3 font-display text-xl font-bold md:text-2xl">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded bg-sun text-ink"><Check size={18} /></span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-5">
            {VALUES.map(([t, d], i) => (
              <div key={t} data-d={i} className="reveal rounded-2xl border-2 border-white/20 p-7">
                <span className="font-display text-sm font-extrabold text-sun">0{i + 1}</span>
                <h3 className="mt-3 font-display text-2xl font-extrabold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-bone/65">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sun py-20 text-ink md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center md:px-8">
          <div>
            <h2 className="reveal font-display text-4xl font-extrabold leading-[1] tracking-tighter md:text-6xl">
              Excellence is not printed.
              <br />
              It is crafted.
            </h2>
            <p className="reveal mt-4 text-sm font-semibold" data-d="1">
              {PHONES[0].display} · {EMAIL}
            </p>
          </div>
          <div className="reveal flex flex-wrap gap-4" data-d="1">
            <a href={href("custom")} className="btn bg-ink text-sun">
              Get a quote <ArrowRight size={17} />
            </a>
            <a href={href("collections")} className="btn bg-white text-ink">
              Browse products
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
