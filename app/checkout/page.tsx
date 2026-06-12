"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "../../components/cart-context";
import { formatINR } from "../../lib/products";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, Check } from "lucide-react";

export default function CheckoutPage() {
  const { items, total, clear } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [orderId, setOrderId] = useState("");

  const nameValid = name.trim().length > 0;
  const phoneValid = phone.replace(/\D/g, "").length >= 10;
  const addressValid = address.trim().length > 0;
  const pincodeValid = /^\d{6}$/.test(pincode.trim());
  const isValid = nameValid && phoneValid && addressValid && pincodeValid;

  function handlePlaceOrder() {
    if (!isValid) return;
    const id = "THR" + Date.now().toString().slice(-8);
    setOrderId(id);
    setConfirmed(true);
    clear();
  }

  // Empty cart state
  if (items.length === 0 && !confirmed) {
    return (
      <main className="min-h-screen bg-base flex flex-col items-center justify-center px-6 pt-24 pb-20">
        <p className="font-display text-[clamp(48px,6vw,80px)] text-ink tracking-wide text-center text-balance leading-none mb-4">
          NOTHING HERE YET
        </p>
        <p className="font-body text-muted text-[16px] text-center mb-10 max-w-xs">
          Your bag is empty. Go pick something worth wearing.
        </p>
        <Link
          href="/shop"
          className="group relative font-body text-[12px] uppercase tracking-[0.12em] text-ink pb-px overflow-hidden"
        >
          <span>Browse the drop</span>
          <span className="absolute bottom-0 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-300 ease-in-out" />
        </Link>
      </main>
    );
  }

  // Confirmation state
  if (confirmed) {
    return (
      <main className="min-h-screen bg-base flex flex-col items-center justify-center px-6 pt-24 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[520px]"
        >
          <div className="w-10 h-10 bg-primary flex items-center justify-center mb-8">
            <Check size={20} className="text-primary-ink" />
          </div>

          <p className="font-body text-[12px] uppercase tracking-[0.12em] text-muted mb-3">
            Order confirmed
          </p>

          <h1 className="font-display text-[clamp(48px,6vw,80px)] text-ink leading-none tracking-wide mb-6 text-balance">
            IT&apos;S ON ITS WAY.
          </h1>

          <div className="border-t border-line pt-6 mb-6">
            <p className="font-body text-[16px] text-ink mb-1">
              Order ID:{" "}
              <span className="font-body text-accent tracking-widest">
                {orderId}
              </span>
            </p>
            <p className="font-body text-[16px] text-muted leading-relaxed">
              Payment will be collected on delivery — UPI or cash, your call.
              We&apos;ll pack it tight and ship it fast.
            </p>
          </div>

          <Link
            href="/shop"
            className="group relative inline-block font-body text-[12px] uppercase tracking-[0.12em] text-ink pb-px overflow-hidden"
          >
            <span>Continue shopping</span>
            <span className="absolute bottom-0 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-300 ease-in-out" />
          </Link>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-base pt-20 pb-24">
      {/* Page header */}
      <div className="border-b border-line">
        <div className="max-w-[1200px] mx-auto px-6 py-8 flex items-end justify-between gap-4">
          <div>
            <p className="font-body text-[12px] uppercase tracking-[0.12em] text-muted mb-2">
              Final step
            </p>
            <h1 className="font-display text-[clamp(38px,5vw,64px)] text-ink leading-none tracking-wide">
              PLACE YOUR ORDER
            </h1>
          </div>
          <Link
            href="/shop"
            className="group relative flex items-center gap-2 font-body text-[12px] uppercase tracking-[0.12em] text-muted pb-px overflow-hidden shrink-0 mb-2"
          >
            <ChevronLeft size={14} />
            <span>Back to shop</span>
            <span className="absolute bottom-0 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-300 ease-in-out" />
          </Link>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_400px] gap-12 md:gap-16 items-start">
          {/* ── Left: Form ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-body text-[12px] uppercase tracking-[0.12em] text-muted mb-8">
              Delivery details
            </p>

            <div className="flex flex-col gap-6">
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="name"
                  className="font-body text-[12px] uppercase tracking-[0.12em] text-ink"
                >
                  Full name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="As on delivery address"
                  className="bg-surface border border-line text-ink font-body text-[16px] px-4 py-3 outline-none placeholder:text-muted focus:border-accent transition-colors duration-200"
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="phone"
                  className="font-body text-[12px] uppercase tracking-[0.12em] text-ink"
                >
                  Phone number
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="bg-surface border border-line text-ink font-body text-[16px] px-4 py-3 outline-none placeholder:text-muted focus:border-accent transition-colors duration-200"
                />
              </div>

              {/* Address */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="address"
                  className="font-body text-[12px] uppercase tracking-[0.12em] text-ink"
                >
                  Delivery address
                </label>
                <textarea
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Flat / house number, street, locality"
                  rows={3}
                  className="bg-surface border border-line text-ink font-body text-[16px] px-4 py-3 outline-none placeholder:text-muted focus:border-accent transition-colors duration-200 resize-none"
                />
              </div>

              {/* Pincode */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="pincode"
                  className="font-body text-[12px] uppercase tracking-[0.12em] text-ink"
                >
                  Pincode
                </label>
                <input
                  id="pincode"
                  type="text"
                  value={pincode}
                  onChange={(e) =>
                    setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  placeholder="6-digit pincode"
                  className="bg-surface border border-line text-ink font-body text-[16px] px-4 py-3 outline-none placeholder:text-muted focus:border-accent transition-colors duration-200"
                />
              </div>
            </div>

            {/* Payment note */}
            <div className="mt-10 border-t border-line pt-6">
              <p className="font-body text-[12px] uppercase tracking-[0.12em] text-muted mb-2">
                Payment
              </p>
              <p className="font-body text-[16px] text-ink leading-relaxed">
                Collected on confirmation — UPI or cash on delivery.
                No card details needed right now.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-10">
              <button
                onClick={handlePlaceOrder}
                disabled={!isValid}
                aria-label="Place order"
                className={`w-full font-display tracking-widest text-[20px] py-4 transition-colors duration-200 ${
                  isValid
                    ? "bg-primary text-primary-ink cursor-pointer hover:bg-accent"
                    : "bg-surface text-muted cursor-not-allowed border border-line"
                }`}
              >
                {isValid
                  ? `PLACE ORDER — ${formatINR(total)}`
                  : "FILL IN YOUR DETAILS"}
              </button>
              {!isValid && (
                <p className="font-body text-[12px] text-muted mt-3">
                  All fields required. Phone must be 10+ digits, pincode exactly 6.
                </p>
              )}
            </div>
          </motion.div>

          {/* ── Right: Order Summary ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="bg-surface border border-line"
          >
            <div className="px-6 py-5 border-b border-line">
              <p className="font-display text-[22px] tracking-widest text-ink">
                YOUR BAG
              </p>
            </div>

            <div className="divide-y divide-line">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.product.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="px-6 py-5 flex gap-4 items-start"
                  >
                    <div className="w-16 h-16 shrink-0 overflow-hidden">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-[18px] tracking-wide text-ink leading-tight mb-1">
                        {item.product.name.toUpperCase()}
                      </p>
                      <p className="font-body text-[12px] text-muted mb-2">
                        Qty: {item.qty}
                      </p>
                      <p className="font-body text-[14px] text-accent font-medium">
                        {formatINR(item.product.price * item.qty)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Totals */}
            <div className="px-6 py-5 border-t border-line flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <span className="font-body text-[12px] uppercase tracking-[0.12em] text-muted">
                  Subtotal
                </span>
                <span className="font-body text-[16px] text-ink">
                  {formatINR(total)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-body text-[12px] uppercase tracking-[0.12em] text-muted">
                  Shipping
                </span>
                <span className="font-body text-[16px] text-ink">
                  {total >= 999 ? "Free" : formatINR(60)}
                </span>
              </div>
              <div className="h-px bg-line" />
              <div className="flex justify-between items-center">
                <span className="font-body text-[14px] uppercase tracking-[0.12em] text-ink">
                  Total
                </span>
                <span className="font-display text-[24px] tracking-wide text-accent">
                  {formatINR(total >= 999 ? total : total + 60)}
                </span>
              </div>
              {total < 999 && (
                <p className="font-body text-[12px] text-muted">
                  Add{" "}
                  <span className="text-ink">{formatINR(999 - total)}</span>{" "}
                  more for free shipping.
                </p>
              )}
            </div>

            {/* Spec strip */}
            <div className="px-6 py-5 border-t border-line bg-base">
              <p className="font-body text-[12px] uppercase tracking-[0.12em] text-muted mb-3">
                In the box
              </p>
              <div className="flex flex-col gap-2">
                {[
                  { label: "Fabric", value: "100% Combed Cotton, 240gsm" },
                  { label: "Fit", value: "Oversized, drop shoulder" },
                  { label: "Care", value: "Cold wash inside-out" },
                ].map((spec) => (
                  <div key={spec.label} className="flex gap-3 items-baseline">
                    <span className="font-body text-[11px] uppercase tracking-[0.1em] text-muted w-14 shrink-0">
                      {spec.label}
                    </span>
                    <span className="font-body text-[13px] text-ink">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}