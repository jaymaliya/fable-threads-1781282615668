"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ChevronDown, Star } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { useCart } from "../components/cart-context";
import { PRODUCTS, formatINR } from "../lib/products";
import ProductCatalog from "../components/product-catalog";
import DesignStories from "../components/design-stories";

const STATS = [
  { value: "4", label: "Graphic drops this season" },
  { value: "240gsm", label: "Heavyweight cotton build" },
  { value: "Est. 2024", label: "Born in India" },
];

const REVIEWS = [
  {
    name: "Kabir Nair",
    location: "Pune",
    text: "Ordered two in the same go. The weight on these is real — not the thin stuff you get everywhere else. Both on rotation every week.",
    rating: 5,
  },
  {
    name: "Simran Bajaj",
    location: "Delhi",
    text: "Saw it on a friend's story, ordered the same day. The Daydreamer print is even better in person. Fits exactly how it should.",
    rating: 5,
  },
  {
    name: "Devansh Shetty",
    location: "Bengaluru",
    text: "Midnight Drive gets a question every time I wear it. I've stopped explaining and started sending the link.",
    rating: 5,
  },
];

const MARQUEE_TEXT = "WEAR WHAT DEFINES YOU";

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={12}
          className={i < rating ? "text-accent fill-accent" : "text-muted"}
        />
      ))}
    </div>
  );
}

export default function HomePage() {
  const { addItem, openCart } = useCart();

  return (
    <div className="bg-base min-h-screen">
      <Navbar />

      {/* ── HERO ── */}
      <section
        id="hero"
        className="relative w-full h-[92vh] min-h-[560px] overflow-hidden"
      >
        <img
          src="/product-3.jpg"
          alt="Midnight Drive Tee — full-chest cinematic city print"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Dark overlay tuned to let type breathe */}
        <div className="absolute inset-0 bg-ink/5" />

        {/* Top-left wordmark + tagline */}
        <div className="absolute top-0 left-0 p-8 md:p-12 flex flex-col gap-2">
          <motion.h1
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(64px,10vw,140px)] leading-none tracking-tight text-primary-ink drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
            style={{ letterSpacing: "-0.01em" }}
          >
            THREADS
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="font-body font-medium text-primary-ink/80 tracking-[0.14em] uppercase text-[13px]"
          >
            WEAR WHAT DEFINES YOU
          </motion.p>
        </div>

        {/* Bottom-left CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="absolute bottom-10 left-8 md:left-12"
        >
          <Link
            href="/#product-catalog"
            className="group font-body font-medium text-primary-ink tracking-[0.1em] uppercase text-sm relative inline-block"
          >
            SHOP NOW
            <span className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
          </Link>
        </motion.div>

        {/* Stat strip — bottom right */}
        <div className="absolute bottom-10 right-8 md:right-12 hidden md:flex gap-10">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col items-end gap-0.5">
              <span className="font-display text-2xl text-primary-ink leading-none">
                {s.value}
              </span>
              <span className="font-body text-[11px] text-primary-ink/60 tracking-[0.1em] uppercase text-right">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRODUCT CATALOG ── */}
      <ProductCatalog products={PRODUCTS} />

      {/* ── DROP STATEMENT ── */}
      <section id="drop-statement" className="bg-base py-24 md:py-36">
        <FadeUp className="max-w-5xl mx-auto px-6 md:px-12 text-center">
          <p className="font-body text-[11px] tracking-[0.18em] uppercase text-muted mb-6">
            THIS SEASON
          </p>
          <h2
            className="font-display leading-none text-primary-ink"
            style={{ fontSize: "clamp(48px,7vw,96px)" }}
          >
            THE COTTON
            <br />
            DOES THE{" "}
            <span className="text-accent">TALKING.</span>
          </h2>
          <p className="font-body text-primary-ink/60 mt-8 max-w-sm mx-auto leading-relaxed text-base">
            Four prints. Four moods. No filler, no excess. Pick the one that
            already sounds like you.
          </p>
        </FadeUp>

        {/* Mobile stat strip */}
        <div className="flex md:hidden justify-center gap-10 mt-14 px-6">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-1">
              <span className="font-display text-2xl text-primary-ink">
                {s.value}
              </span>
              <span className="font-body text-[10px] text-muted tracking-[0.1em] uppercase text-center">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── DESIGN STORIES ── */}
      <DesignStories products={PRODUCTS} />

      {/* ── SPEC STRIP ── */}
      <section className="bg-base border-t border-b border-line py-10">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Fabric", value: "100% Combed Cotton, 240gsm" },
              { label: "Fit", value: "Oversized, drop shoulder" },
              { label: "Print Method", value: "Screen print / DTG" },
              { label: "Care", value: "Cold wash inside-out, no tumble dry" },
            ].map((spec) => (
              <div key={spec.label} className="flex flex-col gap-1">
                <span className="font-body text-[11px] tracking-[0.14em] uppercase text-muted">
                  {spec.label}
                </span>
                <span className="font-body text-[15px] text-primary-ink leading-snug">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REAL WEAR STRIP ── */}
      <section id="real-wear" className="bg-surface overflow-hidden">
        <div className="w-full">
          <div className="relative w-full" style={{ maxHeight: "80vh" }}>
            <img
              src="/product-4.jpg"
              alt="Own Path Tee worn on a street in Bengaluru — oversized navy, left-chest block print"
              className="w-full object-cover object-top"
              style={{ maxHeight: "80vh" }}
            />
            {/* Overlay caption bar */}
            <div className="absolute bottom-0 left-0 right-0 bg-base/80 px-6 py-3 flex flex-wrap items-center gap-4 md:gap-10">
              <span className="font-body text-[11px] tracking-[0.14em] uppercase text-muted">
                Urban street · India
              </span>
              <span className="font-body text-[11px] text-primary-ink/70">
                Own Path Tee — Size L
              </span>
              <Link
                href="/product?id=p4"
                className="group font-body text-[11px] tracking-[0.1em] uppercase text-accent relative inline-block ml-auto"
              >
                Shop This
                <span className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SOCIAL TRUST ── */}
      <section id="social-trust" className="bg-surface py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <FadeUp className="mb-12">
            <p className="font-body text-[11px] tracking-[0.18em] uppercase text-muted mb-2">
              WORN & RATED
            </p>
            <h2
              className="font-display text-primary-ink leading-none"
              style={{ fontSize: "clamp(32px,4vw,48px)" }}
            >
              WHAT THEY SAID.
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-line">
            {REVIEWS.map((review, i) => (
              <FadeUp key={review.name} delay={i * 0.1}>
                <div className="border-b md:border-b-0 md:border-r border-line last:border-0 px-0 md:px-8 py-10 first:pl-0 last:pr-0 flex flex-col gap-4">
                  <StarRating rating={review.rating} />
                  <p className="font-body text-primary-ink/90 leading-relaxed text-[15px]">
                    "{review.text}"
                  </p>
                  <div className="flex flex-col gap-0.5 mt-auto">
                    <span className="font-body font-medium text-primary-ink text-sm">
                      {review.name}
                    </span>
                    <span className="font-body text-[11px] text-muted tracking-[0.1em] uppercase">
                      {review.location}
                    </span>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL STRIP (Marquee) ── */}
      <section id="final-strip" className="bg-primary overflow-hidden py-5">
        <MarqueeStrip />
      </section>

      <Footer />
    </div>
  );
}

function MarqueeStrip() {
  const text = `${MARQUEE_TEXT}  ·  ${MARQUEE_TEXT}  ·  ${MARQUEE_TEXT}  ·  ${MARQUEE_TEXT}  ·  `;
  return (
    <motion.div
      className="flex whitespace-nowrap will-change-transform"
      animate={{ x: ["0%", "-50%"] }}
      transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
    >
      {[0, 1].map((i) => (
        <span
          key={i}
          className="font-display text-[32px] text-primary-ink tracking-widest inline-block"
          style={{ paddingRight: "4rem" }}
        >
          {text}
        </span>
      ))}
    </motion.div>
  );
}