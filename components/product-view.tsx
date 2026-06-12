"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import Navbar from "./navbar";
import Footer from "./footer";
import { useCart } from "./cart-context";
import { PRODUCTS, formatINR, type Product } from "../lib/products";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

const SPEC_DETAILS = [
  { label: "Fabric", value: "100% Combed Cotton, 240gsm" },
  { label: "Fit", value: "Oversized, drop shoulder" },
  { label: "Print Method", value: "Screen print / DTG" },
  { label: "Care", value: "Cold wash inside-out, no tumble dry" },
];

const STATS = [
  { value: "4", label: "Graphic drops this season" },
  { value: "240gsm", label: "Heavyweight cotton build" },
  { value: "Est. 2024", label: "Born in India" },
];

const SELLING_POINTS: Record<string, string[]> = {
  p1: [
    "The back graphic is hand-drawn — each line deliberate, nothing digital-clean about it.",
    "Heavyweight 240gsm cotton that sits on the body, not against it.",
    "Cream base means it ages with wear — gets better, not worse.",
  ],
  p2: [
    "Botanical engraving printed in forest green on a clean white base — two colours, zero noise.",
    "The arch lettering is tight and intentional, not decorative.",
    "Washes flat — the print holds its shape after every cycle.",
  ],
  p3: [
    "Full-chest photographic print — wet asphalt, ambient city glow. Looks like a film poster.",
    "Washed black base so it already looks lived-in on day one.",
    "The kind of piece people ask about before you say a word.",
  ],
  p4: [
    "Left chest block text — no back graphic, no noise. Just the sentence.",
    "Navy base, heavier than it looks, worn loose.",
    "The tee you reach for when you don't want to think about it.",
  ],
};

const TRUST_ITEMS = [
  { icon: Truck, line: "Free delivery above ₹999. Usually 3–5 days." },
  { icon: RotateCcw, line: "7-day returns. No questions beyond the basics." },
  { icon: ShieldCheck, line: "Cash on delivery available across India." },
];

const REVIEWS = [
  {
    name: "Kabir Nair",
    location: "Pune",
    body: "Ordered two in the same cart. Both on rotation since day one — the weight is real, nothing like what you get elsewhere at this price.",
    stars: 5,
  },
  {
    name: "Simran Bajaj",
    location: "Delhi",
    body: "Found threads through a friend's story and took a shot. The Daydreamer back graphic is even better in person — every line is clean.",
    stars: 5,
  },
  {
    name: "Devansh Shetty",
    location: "Bengaluru",
    body: "I've been asked about the Midnight Drive tee more times than I can count. Doesn't wash out, doesn't lose shape. Worth every rupee.",
    stars: 5,
  },
];

function StarRow({ count }: { count: number }) {
  return (
    <span className="flex gap-1" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="10"
          height="10"
          viewBox="0 0 10 10"
          aria-hidden="true"
        >
          <rect
            width="10"
            height="10"
            className={i < count ? "fill-accent" : "fill-line"}
          />
        </svg>
      ))}
    </span>
  );
}

export default function ProductView({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const { addItem, openCart } = useCart();

  const otherProducts = PRODUCTS.filter((p) => p.id !== product.id);
  const points = SELLING_POINTS[product.id] ?? [];

  function handleAdd() {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addItem(product);
    openCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  }

  return (
    <div className="bg-base min-h-screen flex flex-col">
      <Navbar />

      {/* Back link */}
      <div className="max-w-[1200px] mx-auto w-full px-6 pt-8 pb-0">
        <Link
          href="/shop"
          className="inline-flex items-center gap-1 text-muted font-body text-xs tracking-widest uppercase hover:text-ink transition-colors duration-200 group"
          aria-label="Back to shop"
        >
          <ChevronLeft size={14} />
          <span className="relative">
            All pieces
            <span className="absolute left-0 -bottom-px h-px w-0 bg-accent group-hover:w-full transition-all duration-300" />
          </span>
        </Link>
      </div>

      {/* Main product section */}
      <main className="flex-1">
        <section className="max-w-[1200px] mx-auto px-6 py-12 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-16 lg:gap-24 items-start">

            {/* Image column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full"
            >
              {product.tag && (
                <span className="absolute z-10 bg-primary text-primary-ink font-body text-xs tracking-widest uppercase px-3 py-1 top-4 left-4">
                  {product.tag}
                </span>
              )}
              <img
                src={product.image}
                alt={product.name}
                className="w-full object-cover"
                style={{ aspectRatio: "4/5" }}
              />

              {/* Spec strip inset — appears below image on mobile, inside column on desktop */}
              <div className="hidden md:grid grid-cols-3 border-t border-line mt-0">
                {STATS.map(({ value, label }) => (
                  <div
                    key={label}
                    className="flex flex-col gap-1 py-5 px-4 border-r border-line last:border-r-0"
                  >
                    <span
                      className="font-display text-accent leading-none uppercase"
                      style={{ fontSize: "22px", letterSpacing: "0.02em" }}
                    >
                      {value}
                    </span>
                    <span
                      className="font-body text-muted uppercase tracking-widest leading-snug"
                      style={{ fontSize: "11px" }}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Detail column */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-8 pt-8 md:pt-0"
            >
              {/* Eyebrow — numbered, voice-specific */}
              <div className="flex items-center gap-3">
                <span
                  className="font-body text-muted uppercase tracking-[0.16em]"
                  style={{ fontSize: "11px" }}
                >
                  01 — Season Drop
                </span>
                {product.tag && (
                  <span
                    className="font-body text-accent uppercase tracking-widest border border-accent px-2 py-px"
                    style={{ fontSize: "11px" }}
                  >
                    {product.tag}
                  </span>
                )}
              </div>

              {/* Product name — weight contrast, no italic (display is single-style condensed) */}
              <div>
                <h1
                  className="font-display text-ink leading-none uppercase text-pretty"
                  style={{ fontSize: "clamp(48px, 7vw, 84px)", letterSpacing: "-0.01em" }}
                >
                  {product.name.replace(" Tee", "")}
                  <span
                    className="font-display text-muted leading-none uppercase block"
                    style={{ fontSize: "clamp(20px, 2.5vw, 32px)", letterSpacing: "0.08em", marginTop: "4px" }}
                  >
                    Tee
                  </span>
                </h1>
                <div className="flex items-baseline gap-4 mt-4">
                  <span
                    className="font-display text-accent leading-none"
                    style={{ fontSize: "32px" }}
                  >
                    {formatINR(product.price)}
                  </span>
                  <span
                    className="font-body text-muted uppercase tracking-widest"
                    style={{ fontSize: "11px" }}
                  >
                    incl. GST
                  </span>
                </div>
              </div>

              {/* Description + selling points */}
              <div className="flex flex-col gap-3 border-t border-line pt-6">
                <p
                  className="font-body text-ink leading-relaxed"
                  style={{ fontSize: "16px", lineHeight: "1.55" }}
                >
                  {product.description}
                </p>
                <ul className="flex flex-col gap-2 mt-2">
                  {points.map((pt, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="mt-[7px] w-1 h-1 bg-accent flex-shrink-0 inline-block" />
                      <span
                        className="font-body text-muted leading-snug"
                        style={{ fontSize: "14px", lineHeight: "1.5" }}
                      >
                        {pt}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Size selector */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span
                    className="font-body text-muted uppercase tracking-widest"
                    style={{ fontSize: "11px" }}
                  >
                    02 — Select Size
                  </span>
                  {sizeError && (
                    <span
                      className="font-body text-accent tracking-wide"
                      style={{ fontSize: "12px" }}
                    >
                      Pick a size first
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => {
                        setSelectedSize(sz);
                        setSizeError(false);
                      }}
                      aria-label={`Size ${sz}`}
                      className={[
                        "font-body text-sm tracking-widest uppercase px-4 py-2 border transition-colors duration-150 relative group",
                        selectedSize === sz
                          ? "border-accent text-ink bg-surface"
                          : "border-line text-muted hover:border-ink/60 hover:text-ink bg-transparent",
                      ].join(" ")}
                    >
                      {sz}
                      <span
                        className={[
                          "absolute left-0 -bottom-px h-px bg-accent transition-all duration-300",
                          selectedSize === sz ? "w-full" : "w-0 group-hover:w-full",
                        ].join(" ")}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to cart — primary action, most prominent element */}
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleAdd}
                className="relative w-full bg-primary text-primary-ink font-display uppercase py-5 overflow-hidden group"
                style={{ fontSize: "22px", letterSpacing: "0.12em" }}
                aria-label={`Add ${product.name} to bag`}
              >
                <span className="relative z-10">
                  {added ? "In your bag" : "Add to bag"}
                </span>
                {/* Microbrand underline rule — accent line, full width on hover */}
                <span className="absolute left-0 bottom-0 h-px bg-accent w-0 group-hover:w-full transition-all duration-500" />
              </motion.button>

              {/* Trust row */}
              <div className="flex flex-col gap-3 border-t border-line pt-6">
                {TRUST_ITEMS.map(({ icon: Icon, line }) => (
                  <div key={line} className="flex items-start gap-3">
                    <Icon size={16} className="text-muted mt-px flex-shrink-0" />
                    <span
                      className="font-body text-muted leading-snug"
                      style={{ fontSize: "13px" }}
                    >
                      {line}
                    </span>
                  </div>
                ))}
              </div>

              {/* Spec strip — 03 eyebrow label */}
              <div className="border-t border-line pt-6">
                <p
                  className="font-body text-muted uppercase tracking-[0.16em] mb-5"
                  style={{ fontSize: "11px" }}
                >
                  03 — The Details
                </p>
                {/* Asymmetric layout: two specs span full width, two sit side-by-side */}
                <dl className="flex flex-col gap-0 border-t border-line">
                  {SPEC_DETAILS.map(({ label, value }, i) => (
                    <div
                      key={label}
                      className="flex items-baseline justify-between border-b border-line py-3 gap-4"
                    >
                      <dt
                        className="font-body text-muted uppercase tracking-widest flex-shrink-0"
                        style={{ fontSize: "11px" }}
                      >
                        {label}
                      </dt>
                      <dd
                        className="font-body text-ink text-right"
                        style={{ fontSize: "14px" }}
                      >
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </motion.div>
          </div>

          {/* Mobile stat strip — shown only on mobile below the two columns */}
          <div className="grid grid-cols-3 border border-line mt-10 md:hidden">
            {STATS.map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col gap-1 py-4 px-3 border-r border-line last:border-r-0"
              >
                <span
                  className="font-display text-accent leading-none uppercase"
                  style={{ fontSize: "18px" }}
                >
                  {value}
                </span>
                <span
                  className="font-body text-muted uppercase tracking-widest leading-snug"
                  style={{ fontSize: "10px" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Drop Statement — full-bleed dark, alternates rhythm from light content above */}
        <section className="bg-base border-t border-b border-line py-24 px-6">
          <div className="max-w-[900px] mx-auto">
            <p
              className="font-body text-muted uppercase tracking-[0.16em] mb-6 text-center"
              style={{ fontSize: "11px" }}
            >
              04 — Point of View
            </p>
            <p
              className="font-display uppercase text-ink text-center leading-none text-pretty"
              style={{ fontSize: "clamp(36px, 6vw, 80px)", letterSpacing: "0.02em" }}
            >
              The cotton{" "}
              <span className="text-accent">does</span>
              {" "}the talking.
            </p>
            <p
              className="font-body text-muted text-center mt-6 mx-auto max-w-sm leading-relaxed"
              style={{ fontSize: "15px", lineHeight: "1.6" }}
            >
              Four prints, one fabric weight, zero filler. This is what the season looks like.
            </p>
          </div>
        </section>

        {/* Reviews — surface background, alternates from dark base above */}
        <section className="bg-surface border-b border-line py-20 px-6">
          <div className="max-w-[1200px] mx-auto">
            <div className="flex items-baseline justify-between mb-10 border-b border-line pb-5">
              <p
                className="font-body text-muted uppercase tracking-[0.16em]"
                style={{ fontSize: "11px" }}
              >
                05 — What They Wore
              </p>
              <span
                className="font-body text-muted uppercase tracking-widest"
                style={{ fontSize: "11px" }}
              >
                {REVIEWS.length} reviews
              </span>
            </div>

            {/* Asymmetric review layout: first card is dominant, two stack beside it */}
            <div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr_1fr] gap-px bg-line">
              {REVIEWS.map((review, i) => (
                <div
                  key={review.name}
                  className={[
                    "bg-surface flex flex-col justify-between p-6 gap-6",
                    i === 0 ? "md:p-10" : "p-6",
                  ].join(" ")}
                >
                  <p
                    className="font-body text-ink leading-relaxed"
                    style={{ fontSize: i === 0 ? "16px" : "14px", lineHeight: "1.6" }}
                  >
                    "{review.body}"
                  </p>
                  <div className="flex flex-col gap-2">
                    <StarRow count={review.stars} />
                    <span
                      className="font-body text-ink"
                      style={{ fontSize: "14px" }}
                    >
                      {review.name}
                    </span>
                    <span
                      className="font-body text-muted uppercase tracking-widest"
                      style={{ fontSize: "11px" }}
                    >
                      {review.location}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* More from threads — inverted band, ink background */}
        <section className="bg-ink py-20 px-6" id="more-from-threads">
          <div className="max-w-[1200px] mx-auto">
            {/* Section header */}
            <div className="flex items-baseline justify-between mb-10 border-b border-base/20 pb-5">
              <p
                className="font-body text-paper/60 uppercase tracking-[0.16em]"
                style={{ fontSize: "11px" }}
              >
                06 — More from threads
              </p>
              <Link
                href="/shop"
                className="font-body text-paper/60 uppercase tracking-widest hover:text-paper relative group transition-colors duration-200"
                style={{ fontSize: "11px" }}
              >
                View all
                <span className="absolute left-0 -bottom-px h-px bg-accent w-0 group-hover:w-full transition-all duration-300" />
              </Link>
            </div>

            {/* Recto/verso alternating grid — Brain Dead abrupt tonal logic applied to cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-base/30">
              {otherProducts.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-ink"
                >
                  <Link
                    href={`/product?id=${p.id}`}
                    className="block group relative overflow-hidden"
                    aria-label={`View ${p.name}`}
                  >
                    {/* Image */}
                    <div className="relative overflow-hidden" style={{ aspectRatio: "4/5" }}>
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      {p.tag && (
                        <span className="absolute bg-primary text-primary-ink font-body text-xs tracking-widest uppercase px-3 py-1 z-10 top-3 left-3">
                          {p.tag}
                        </span>
                      )}
                      {/* Hover overlay — Awake NY: type and image share one plane */}
                      <div className="absolute inset-0 bg-base/70 flex flex-col items-start justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span
                          className="font-display text-paper uppercase leading-none relative"
                          style={{ fontSize: "18px", letterSpacing: "0.06em" }}
                        >
                          View piece
                          <span className="absolute left-0 -bottom-px h-px bg-accent w-full" />
                        </span>
                        <span
                          className="font-body text-paper/70 mt-2"
                          style={{ fontSize: "13px" }}
                        >
                          {formatINR(p.price)}
                        </span>
                      </div>
                    </div>

                    {/* Card text */}
                    <div className="py-4 px-2">
                      <p
                        className="font-display text-paper uppercase leading-none relative inline-block"
                        style={{ fontSize: "20px" }}
                      >
                        {p.name}
                        {/* Microbrand underline — accent rule on hover */}
                        <span className="absolute left-0 -bottom-px h-px bg-accent w-0 group-hover:w-full transition-all duration-300" />
                      </p>
                      <p
                        className="font-body text-paper/50 mt-1"
                        style={{ fontSize: "13px" }}
                      >
                        {formatINR(p.price)}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Marquee strip — primary green band, closes the page with energy */}
        <div
          className="bg-primary overflow-hidden py-5 flex items-center border-t border-primary"
          aria-hidden="true"
        >
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 18, ease: "linear", repeat: Infinity }}
            className="flex items-center gap-0 whitespace-nowrap"
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="flex items-center gap-6 px-6">
                <span
                  className="font-display text-primary-ink uppercase"
                  style={{ fontSize: "28px", letterSpacing: "0.08em" }}
                >
                  Wear What Defines You
                </span>
                <span className="w-2 h-2 bg-primary-ink inline-block flex-shrink-0" />
              </span>
            ))}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}