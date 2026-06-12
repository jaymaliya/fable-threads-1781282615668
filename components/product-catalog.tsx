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

function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const { addItem, openCart } = useCart();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.45,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col"
    >
      {/* Image container */}
      <div className="relative overflow-hidden aspect-square">
        <Link href={`/product?id=${product.id}`} tabIndex={-1}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500"
            style={{ transform: hovered ? "scale(1.04)" : "scale(1)" }}
          />
        </Link>

        {/* Tag badge — inset from corner to avoid radius clip (radius=0 here but following inset rule) */}
        {product.tag && (
          <span className="absolute top-3 left-3 bg-primary text-primary-ink font-body font-medium text-[11px] tracking-[0.1em] uppercase px-2 py-1">
            {product.tag}
          </span>
        )}

        {/* Hover overlay — Quick add */}
        <motion.div
          initial={false}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-x-0 bottom-0 bg-base/90 flex items-center justify-between px-4 py-3 pointer-events-none"
          style={{ pointerEvents: hovered ? "auto" : "none" }}
        >
          <span className="font-body text-[12px] tracking-[0.1em] uppercase text-primary-ink/70">
            Quick add
          </span>
          <button
            onClick={() => {
              addItem(product);
              openCart();
            }}
            aria-label={`Add ${product.name} to bag`}
            className="flex items-center gap-2 bg-primary text-primary-ink font-body font-medium text-[12px] tracking-[0.08em] uppercase px-3 py-1.5 transition-opacity hover:opacity-90"
          >
            <ShoppingBag size={14} />
            Add
          </button>
        </motion.div>
      </div>

      {/* Card text */}
      <div className="pt-3 pb-5 flex flex-col gap-1">
        <Link
          href={`/product?id=${product.id}`}
          className="group relative inline-block w-fit"
        >
          <span className="font-display text-[22px] leading-tight text-base tracking-wide">
            {product.name.toUpperCase()}
          </span>
          <span
            className="absolute bottom-0 left-0 h-px bg-accent transition-all duration-300"
            style={{ width: hovered ? "100%" : "0%" }}
          />
        </Link>
        <span className="font-body font-medium text-[15px] text-accent">
          {formatINR(product.price)}
        </span>
      </div>
    </motion.div>
  );
}

export default function ProductCatalog({
  products,
}: {
  products: Product[];
}) {
  return (
    <section id="product-catalog" className="bg-primary-ink py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="flex items-end justify-between mb-10 md:mb-14">
          <div>
            <p className="font-body text-[11px] tracking-[0.18em] uppercase text-base/40 mb-2">
              CURRENT DROP
            </p>
            <h2
              className="font-display text-base leading-none"
              style={{ fontSize: "clamp(32px,4vw,48px)" }}
            >
              FOUR PRINTS.
            </h2>
          </div>
          <Link
            href="/shop"
            className="group font-body text-[12px] tracking-[0.12em] uppercase text-base/60 relative inline-block hidden md:block"
          >
            View all
            <span className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
          </Link>
        </div>

        {/* 2-column grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-8 md:gap-y-14">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* Mobile "view all" */}
        <div className="mt-10 flex justify-center md:hidden">
          <Link
            href="/shop"
            className="group font-body text-[12px] tracking-[0.12em] uppercase text-base/60 relative inline-block"
          >
            View all
            <span className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
          </Link>
        </div>
      </div>
    </section>
  );
}