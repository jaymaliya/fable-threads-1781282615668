"use client";

import { useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import { useCart } from "./cart-context";
import { formatINR } from "../lib/products";

export default function CartDrawer() {
  const { items, total, isOpen, closeCart, setQty, removeItem } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-ink/40"
            onClick={closeCart}
            aria-hidden="true"
          />

          {/* Bottom Sheet */}
          <motion.div
            key="cart-sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Your bag"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.35, ease: [0.32, 0, 0.16, 1] }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-surface flex flex-col"
            style={{ maxHeight: "70vh", minHeight: "50vh" }}
          >
            {/* Sheet Header */}
            <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-line flex-shrink-0">
              <h2 className="font-display text-[28px] leading-none tracking-wider text-ink">
                YOUR BAG
              </h2>
              <button
                onClick={closeCart}
                aria-label="Close bag"
                className="group flex items-center gap-1 text-muted hover:text-ink transition-colors duration-200"
              >
                <span className="text-[11px] font-body tracking-[0.12em] uppercase font-medium group-hover:text-accent transition-colors duration-200">
                  CLOSE
                </span>
                <ChevronDown size={16} />
              </button>
            </div>

            {/* Items Area */}
            <div className="flex-1 overflow-y-auto px-6 py-4 min-h-0">
              {items.length === 0 ? (
                /* Empty State */
                <div className="flex flex-col items-start justify-center h-full gap-3 py-8">
                  <p className="font-display text-[42px] leading-none tracking-wider text-ink/20">
                    NOTHING YET.
                  </p>
                  <p className="font-body text-[14px] text-muted leading-relaxed">
                    Pick a print. The cotton is waiting.
                  </p>
                  <button
                    onClick={closeCart}
                    className="group relative mt-2 font-body text-[12px] tracking-[0.12em] uppercase font-medium text-ink pb-px"
                  >
                    <span>Browse the drop</span>
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-300 ease-in-out" />
                  </button>
                </div>
              ) : (
                <ul className="flex flex-col divide-y divide-line">
                  {items.map(({ product, qty }) => (
                    <li key={product.id} className="py-4 flex gap-4 items-start">
                      {/* Product Image */}
                      <div className="flex-shrink-0 w-16 h-20 overflow-hidden bg-base">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0 flex flex-col gap-2">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-display text-[18px] leading-tight tracking-wide text-ink truncate">
                            {product.name}
                          </p>
                          <button
                            onClick={() => removeItem(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="group flex-shrink-0 p-1 text-muted hover:text-ink transition-colors duration-200"
                          >
                            <X size={14} />
                          </button>
                        </div>

                        <p className="font-body text-[14px] font-medium text-accent">
                          {formatINR(product.price)}
                        </p>

                        {/* Qty Stepper */}
                        <div className="flex items-center gap-0 border border-line w-fit">
                          <button
                            onClick={() => setQty(product.id, qty - 1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-ink hover:bg-line transition-colors duration-150 font-body text-[16px] font-medium"
                          >
                            −
                          </button>
                          <span className="w-8 h-8 flex items-center justify-center font-body text-[13px] font-medium text-ink border-x border-line">
                            {qty}
                          </span>
                          <button
                            onClick={() => setQty(product.id, qty + 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-ink hover:bg-line transition-colors duration-150 font-body text-[16px] font-medium"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer — Total + Checkout */}
            {items.length > 0 && (
              <div className="flex-shrink-0 border-t border-line px-6 pt-4 pb-6 flex flex-col gap-4 bg-surface">
                {/* Total Row */}
                <div className="flex items-baseline justify-between">
                  <span className="font-body text-[11px] tracking-[0.12em] uppercase font-medium text-muted">
                    Total
                  </span>
                  <span className="font-display text-[24px] leading-none tracking-wider text-ink">
                    {formatINR(total)}
                  </span>
                </div>

                {/* Sub-note */}
                <p className="font-body text-[12px] text-muted leading-snug -mt-2">
                  Shipping calculated at checkout. Free above ₹999.
                </p>

                {/* Checkout CTA */}
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="group relative w-full bg-primary text-primary-ink font-display text-[20px] tracking-[0.1em] text-center py-4 leading-none block overflow-hidden"
                >
                  <span className="relative z-10">CHECKOUT</span>
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-400 ease-in-out z-20" />
                </Link>

                {/* Continue shopping */}
                <button
                  onClick={closeCart}
                  className="group relative self-center font-body text-[12px] tracking-[0.12em] uppercase font-medium text-muted hover:text-ink transition-colors duration-200 pb-px"
                >
                  <span>Keep browsing</span>
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-300 ease-in-out" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}