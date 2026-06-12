"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, ArrowRight } from "lucide-react";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";
import { useCart } from "../../components/cart-context";
import { PRODUCTS, formatINR } from "../../lib/products";

const ALL_TAGS = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.tag).filter(Boolean) as string[]))];
const HAS_FILTERS = ALL_TAGS.length > 1;

function ProductCard({
  product,
  index,
  large = false,
}: {
  product: (typeof PRODUCTS)[0];
  index: number;
  large?: boolean;
}) {
  const { addItem, openCart } = useCart();
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    addItem(product);
    openCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image wrapper */}
      <Link
        href={`/product?id=${product.id}`}
        aria-label={`View ${product.name}`}
        className="block relative overflow-hidden"
        style={{ aspectRatio: large ? "3/4" : "4/5" }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          style={{ display: "block" }}
        />

        {/* Tag badge — inset from corner to avoid clip */}
        {product.tag && (
          <span
            className="absolute top-4 left-4 bg-primary text-primary-ink font-body text-[11px] tracking-widest uppercase px-2 py-1 font-medium"
            style={{ letterSpacing: "0.12em" }}
          >
            {product.tag}
          </span>
        )}

        {/* Hover overlay — actions */}
        <div
          className={`absolute inset-0 bg-ink/60 flex flex-col items-start justify-end p-5 transition-opacity duration-300 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <button
            onClick={handleAdd}
            aria-label={`Add ${product.name} to bag`}
            className="w-full bg-primary text-primary-ink font-body font-medium text-sm tracking-wide py-3 mb-2 relative group/btn overflow-hidden"
            style={{ letterSpacing: "0.06em" }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <ShoppingBag size={14} />
              {added ? "Added" : "Add to Bag"}
            </span>
            {/* micro-detail underline */}
            <span className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover/btn:w-full" />
          </button>

          <Link
            href={`/product?id=${product.id}`}
            className="w-full bg-ink/0 border border-primary-ink/40 text-primary-ink font-body font-medium text-sm tracking-wide py-3 text-center relative group/view"
            style={{ letterSpacing: "0.06em" }}
          >
            <span className="flex items-center justify-center gap-2">
              View Details <ArrowRight size={14} />
            </span>
            <span className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover/view:w-full" />
          </Link>
        </div>
      </Link>

      {/* Card text */}
      <div className="pt-4 pb-1 flex flex-col gap-1">
        <Link
          href={`/product?id=${product.id}`}
          className="block relative group/name"
        >
          <span
            className="font-display text-ink text-2xl leading-none tracking-wide uppercase block"
          >
            {product.name}
          </span>
          {/* micro-detail: accent underline on name hover */}
          <span className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover/name:w-full" />
        </Link>
        <p className="font-body text-muted text-sm leading-relaxed mt-1 line-clamp-2">
          {product.description}
        </p>
        <span className="font-body font-medium text-accent text-base mt-2">
          {formatINR(product.price)}
        </span>
      </div>
    </motion.div>
  );
}

export default function ShopPage() {
  const [activeTag, setActiveTag] = useState("All");

  const filtered =
    activeTag === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.tag === activeTag);

  return (
    <div className="bg-base min-h-screen flex flex-col">
      <Navbar />

      {/* Page top padding to clear fixed/absolute nav */}
      <div className="pt-14" />

      {/* ── Shop Header ── bg-surface dark band */}
      <section className="bg-surface border-b border-line py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            {/* Left: editorial header copy */}
            <div className="flex flex-col gap-3">
              <span
                className="font-body text-muted uppercase tracking-widest text-[11px] font-medium"
                style={{ letterSpacing: "0.18em" }}
              >
                Season 01 · Four Drops
              </span>
              <h1
                className="font-display text-ink uppercase leading-none text-balance"
                style={{ fontSize: "clamp(52px, 8vw, 96px)" }}
              >
                The Full
                <br />
                <em className="not-italic text-accent">Run.</em>
              </h1>
            </div>

            {/* Right: subtext + spec strip */}
            <div className="flex flex-col gap-4 md:max-w-xs">
              <p className="font-body text-muted text-base leading-relaxed">
                Four prints. Each one is the whole idea. Pick the one that
                already sounds like you.
              </p>
              {/* Stat strip */}
              <div className="flex gap-6 border-t border-line pt-4">
                <div className="flex flex-col gap-0.5">
                  <span className="font-display text-ink text-2xl leading-none">240gsm</span>
                  <span className="font-body text-muted text-[11px] uppercase tracking-wider" style={{ letterSpacing: "0.12em" }}>Heavyweight cotton</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-display text-ink text-2xl leading-none">100%</span>
                  <span className="font-body text-muted text-[11px] uppercase tracking-wider" style={{ letterSpacing: "0.12em" }}>Combed cotton</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-display text-ink text-2xl leading-none">Est. '24</span>
                  <span className="font-body text-muted text-[11px] uppercase tracking-wider" style={{ letterSpacing: "0.12em" }}>Born in India</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Filter Pills ── only shown when 2+ distinct tags exist */}
      {HAS_FILTERS && (
        <section className="bg-base border-b border-line">
          <div className="max-w-[1200px] mx-auto px-6 py-5 flex items-center gap-3 flex-wrap">
            <span
              className="font-body text-muted text-[11px] uppercase tracking-widest mr-2 hidden sm:inline"
              style={{ letterSpacing: "0.18em" }}
            >
              Filter
            </span>
            {ALL_TAGS.map((tag) => {
              const active = tag === activeTag;
              return (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                  className={`relative font-body text-sm font-medium tracking-wide px-4 py-2 transition-colors duration-200 group/pill ${
                    active
                      ? "bg-primary text-primary-ink"
                      : "bg-surface text-muted hover:text-ink border border-line"
                  }`}
                  style={{ letterSpacing: "0.06em" }}
                >
                  {tag}
                  {/* micro underline on hover for inactive */}
                  {!active && (
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover/pill:w-full" />
                  )}
                </button>
              );
            })}
            <span className="ml-auto font-body text-muted text-sm">
              {filtered.length} piece{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>
        </section>
      )}

      {/* ── Product Grid ── bg-base */}
      <section className="bg-base flex-1 py-12 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-32 text-center"
              >
                <p className="font-display text-muted text-4xl uppercase">Nothing here yet.</p>
              </motion.div>
            ) : (
              <motion.div
                key={activeTag}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {/*
                  Editorial grid composition:
                  — Mobile: single column, all cards equal
                  — md+: A deliberate asymmetric 2-column layout where the
                    first product is DOMINANT (spans full width, landscape crop),
                    then the remaining products pair in a 2-column rhythm.
                  This references Carne Bollente's recto/verso alternation and
                  Brain Dead's abrupt tonal density shifts.
                */}

                {/* ── Featured first card — full width, cinematic ── */}
                {filtered.length >= 1 && (
                  <div className="mb-6 md:mb-8">
                    <FeaturedCard product={filtered[0]} />
                  </div>
                )}

                {/* ── Remaining cards — 2-col grid ── */}
                {filtered.length > 1 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {filtered.slice(1).map((product, i) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        index={i + 1}
                        large={false}
                      />
                    ))}
                  </div>
                )}

                {/* Edge case: filtered shows only 1 item and it's already the featured card */}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── Spec ribbon — dark/ink band between grid and footer ── */}
      <section className="bg-surface border-t border-line border-b border-line py-10 md:py-14">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-line">
            {[
              { label: "Fabric", value: "100% Combed Cotton, 240gsm" },
              { label: "Fit", value: "Oversized, drop shoulder" },
              { label: "Print Method", value: "Screen print / DTG" },
              { label: "Care", value: "Cold wash inside-out, no tumble dry" },
            ].map((spec) => (
              <div key={spec.label} className="md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col gap-1">
                <span
                  className="font-body text-muted uppercase text-[11px] tracking-widest"
                  style={{ letterSpacing: "0.18em" }}
                >
                  {spec.label}
                </span>
                <span className="font-body text-ink text-sm leading-snug font-medium">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   FeaturedCard — editorial full-width first product card
   Landscape on desktop, portrait on mobile.
   Type punched over image, Awake NY–style.
───────────────────────────────────────────────────────── */
function FeaturedCard({ product }: { product: (typeof PRODUCTS)[0] }) {
  const { addItem, openCart } = useCart();
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    addItem(product);
    openCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image — portrait on mobile, landscape on md+ */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
        <Link href={`/product?id=${product.id}`} aria-label={`View ${product.name}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
            style={{ display: "block", transform: hovered ? "scale(1.04)" : "scale(1)", transition: "transform 0.7s cubic-bezier(0.22,1,0.36,1)" }}
          />
        </Link>

        {/* Dark gradient base for legibility */}
        <div className="absolute inset-0 bg-ink/50 pointer-events-none" />

        {/* Tag */}
        {product.tag && (
          <span
            className="absolute top-5 left-5 bg-primary text-primary-ink font-body text-[11px] tracking-widest uppercase px-2 py-1 font-medium"
            style={{ letterSpacing: "0.12em" }}
          >
            {product.tag}
          </span>
        )}

        {/* Type punched over image — Awake NY move */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 pointer-events-none">
          <span
            className="font-body text-primary-ink/70 uppercase text-[11px] tracking-widest block mb-2"
            style={{ letterSpacing: "0.18em" }}
          >
            Drop 01 · Featured
          </span>
          <h2
            className="font-display text-primary-ink uppercase leading-none text-balance"
            style={{ fontSize: "clamp(40px, 6vw, 80px)" }}
          >
            {product.name}
          </h2>
          <p className="font-body text-primary-ink/70 text-sm md:text-base leading-relaxed max-w-md mt-3 hidden md:block">
            {product.description}
          </p>
        </div>

        {/* Hover: action overlay at bottom right */}
        <div
          className={`absolute bottom-6 right-6 md:bottom-10 md:right-10 flex gap-3 pointer-events-auto transition-all duration-300 ${hovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
        >
          <Link
            href={`/product?id=${product.id}`}
            className="bg-ink/0 border border-primary-ink/60 text-primary-ink font-body font-medium text-sm px-5 py-3 relative group/view"
            style={{ letterSpacing: "0.06em" }}
          >
            View
            <span className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover/view:w-full" />
          </Link>
          <button
            onClick={handleAdd}
            aria-label={`Add ${product.name} to bag`}
            className="bg-primary text-primary-ink font-body font-medium text-sm px-5 py-3 flex items-center gap-2 relative group/btn"
            style={{ letterSpacing: "0.06em" }}
          >
            <ShoppingBag size={14} />
            {added ? "Added" : "Add to Bag"}
            <span className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover/btn:w-full" />
          </button>
        </div>
      </div>

      {/* Below-image text strip */}
      <div className="bg-surface border-t border-line px-0 py-5 flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <Link
            href={`/product?id=${product.id}`}
            className="relative group/name inline-block"
          >
            <span className="font-display text-ink text-2xl md:text-3xl uppercase leading-none">
              {product.name}
            </span>
            <span className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover/name:w-full" />
          </Link>
          <p className="font-body text-muted text-sm leading-relaxed max-w-sm md:hidden mt-1">
            {product.description}
          </p>
        </div>
        <div className="flex items-center gap-4 shrink-0 pt-1">
          <span className="font-body font-medium text-accent text-lg">
            {formatINR(product.price)}
          </span>
          <button
            onClick={handleAdd}
            aria-label={`Add ${product.name} to bag`}
            className="relative group/add font-body text-ink text-sm font-medium border-b border-line pb-px"
            style={{ letterSpacing: "0.06em" }}
          >
            + Add
            <span className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover/add:w-full" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}