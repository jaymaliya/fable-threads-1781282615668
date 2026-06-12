"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "./cart-context";
import { formatINR } from "../lib/products";

type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  tag: string | null;
};

const STORY_COPY: Record<string, string> = {
  p1: "Head in the clouds, feet on the ground. The mountain scene on the back is hand-drawn — every line a little off, intentionally. That's the point.",
  p2: "A wildflower pressed into cotton. The arch lettering wraps the print like a seal. Wear it plain, wear it layered — it holds either way.",
  p3: "Wet asphalt, city glow, a car you'll never catch. The full-chest print is cinematic because that's what night drives feel like from the inside.",
  p4: "Left-chest block text. Navy base. Nothing asking for attention it hasn't earned. The piece you reach for on autopilot.",
};

function StoryRow({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const { addItem, openCart } = useCart();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);

  const isEven = index % 2 === 0;
  const isDarkRow = index % 2 !== 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.5,
        delay: 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={isDarkRow ? "bg-base" : "bg-surface"}
    >
      <div
        className={`max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col ${
          isEven ? "md:flex-row" : "md:flex-row-reverse"
        } gap-0`}
        style={{ minHeight: "480px" }}
      >
        {/* Image */}
        <div
          className="relative w-full md:w-[52%] overflow-hidden flex-shrink-0"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{ minHeight: "320px" }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500"
            style={{
              transform: hovered ? "scale(1.03)" : "scale(1)",
              minHeight: "320px",
            }}
          />
          {product.tag && (
            <span className="absolute top-4 left-4 bg-primary text-primary-ink font-body text-[11px] tracking-[0.1em] uppercase px-2 py-1">
              {product.tag}
            </span>
          )}
        </div>

        {/* Copy */}
        <div
          className={`flex-1 flex flex-col justify-center py-12 ${
            isEven ? "md:pl-14 md:pr-0" : "md:pr-14 md:pl-0"
          }`}
        >
          <p className="font-body text-[11px] tracking-[0.18em] uppercase text-muted mb-4">
            {`0${index + 1} / PRINT STORY`}
          </p>
          <h3
            className="font-display text-primary-ink leading-none mb-5"
            style={{ fontSize: "clamp(32px,4vw,48px)" }}
          >
            {product.name.toUpperCase()}
          </h3>
          <p className="font-body text-primary-ink/70 leading-relaxed text-[15px] mb-8 max-w-sm">
            {STORY_COPY[product.id] ?? product.description}
          </p>

          <div className="flex items-center gap-6">
            <span className="font-body font-medium text-accent text-[17px]">
              {formatINR(product.price)}
            </span>
            <button
              onClick={() => {
                addItem(product);
                openCart();
              }}
              aria-label={`Add ${product.name} to bag`}
              className="group flex items-center gap-2 bg-primary text-primary-ink font-body font-medium text-[13px] tracking-[0.1em] uppercase px-5 py-3 relative transition-opacity hover:opacity-90"
            >
              <ShoppingBag size={16} />
              Add to Bag
              <span className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
            </button>
            <Link
              href={`/product?id=${product.id}`}
              className="group font-body text-[12px] tracking-[0.1em] uppercase text-muted relative inline-block"
            >
              Details
              <span className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function DesignStories({
  products,
}: {
  products: Product[];
}) {
  return (
    <section id="design-stories" className="bg-surface">
      {/* Section label */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 pt-16 md:pt-24 pb-10">
        <p className="font-body text-[11px] tracking-[0.18em] uppercase text-muted mb-2">
          PRINT STORIES
        </p>
        <h2
          className="font-display text-primary-ink leading-none"
          style={{ fontSize: "clamp(32px,4vw,48px)" }}
        >
          THE IDEA BEHIND THE INK.
        </h2>
      </div>

      {/* Alternating rows */}
      {products.map((product, i) => (
        <StoryRow key={product.id} product={product} index={i} />
      ))}

      <div className="pb-16 md:pb-24" />
    </section>
  );
}