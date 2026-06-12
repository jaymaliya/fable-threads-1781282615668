"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useCart } from "./cart-context";
import { motion, useAnimationFrame } from "framer-motion";

const NAV_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Drops", href: "/#product-catalog" },
  { label: "Stories", href: "/#design-stories" },
];

const TICKER_TEXT =
  "100% Cotton fabric — Free shipping above ₹999 — Cash on delivery available — 7-day returns";

function Ticker() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLSpanElement>(null);
  const xRef = useRef(0);
  const [contentWidth, setContentWidth] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setContentWidth(contentRef.current.offsetWidth);
    }
  }, []);

  useAnimationFrame((_, delta) => {
    if (!containerRef.current || contentWidth === 0) return;
    xRef.current -= (delta / 1000) * 40;
    if (xRef.current <= -contentWidth) {
      xRef.current = 0;
    }
    containerRef.current.style.transform = `translateX(${xRef.current}px)`;
  });

  const repeated = `${TICKER_TEXT}   ·   ${TICKER_TEXT}   ·   ${TICKER_TEXT}   ·   `;

  return (
    <div className="overflow-hidden flex-1 min-w-0 mx-4 hidden md:block">
      <div
        ref={containerRef}
        className="whitespace-nowrap will-change-transform"
        style={{ display: "inline-block" }}
      >
        <span
          ref={contentRef}
          className="text-muted font-body text-[11px] tracking-[0.1em] uppercase inline-block"
        >
          {repeated}
        </span>
        <span
          className="text-muted font-body text-[11px] tracking-[0.1em] uppercase inline-block"
          aria-hidden="true"
        >
          {repeated}
        </span>
      </div>
    </div>
  );
}

export default function Navbar() {
  const { count, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* ── NAV BAR ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled ? "bg-base border-b border-line" : "bg-base/80 backdrop-blur-sm"
        }`}
        style={{ height: "56px" }}
      >
        <div className="h-full flex items-center px-4 md:px-8 gap-4">
          {/* ── LEFT: NAV LINKS (desktop) + hamburger (mobile) ── */}
          <div className="flex items-center gap-6 flex-shrink-0">
            {/* Mobile: hamburger */}
            <button
              className="md:hidden flex flex-col gap-[5px] group"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              <span
                className={`block h-px w-5 bg-ink transition-transform duration-200 ${
                  mobileOpen ? "rotate-45 translate-y-[7px]" : ""
                }`}
              />
              <span
                className={`block h-px w-5 bg-ink transition-opacity duration-200 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-px w-5 bg-ink transition-transform duration-200 ${
                  mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""
                }`}
              />
            </button>

            {/* Desktop: nav links */}
            <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
              {NAV_LINKS.map((link) => (
                <NavLink key={link.href} href={link.href}>
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* ── CENTER: WORDMARK ── */}
          <div className="flex-1 flex justify-center items-center">
            <Link href="/" className="flex items-center gap-2 group" aria-label="threads — home">
              <span
                className="font-display text-ink leading-none select-none"
                style={{ fontSize: "28px", letterSpacing: "0.02em" }}
              >
                THREADS
              </span>
            </Link>
          </div>

          {/* ── TICKER (desktop, between wordmark and bag) ── */}
          <Ticker />

          {/* ── RIGHT: BAG AFFORDANCE ── */}
          <div className="flex-shrink-0">
            <button
              onClick={openCart}
              aria-label={`Open bag, ${count} item${count !== 1 ? "s" : ""}`}
              className="relative group flex items-center"
            >
              <span
                className="font-body text-ink uppercase tracking-[0.12em] text-[11px] font-medium relative"
                style={{ fontSize: "11px" }}
              >
                <span className="text-muted">[</span>
                <span className="text-ink">BAG </span>
                <span className="text-accent">{count}</span>
                <span className="text-muted">]</span>
                {/* accent underline on hover */}
                <span
                  className="absolute bottom-[-2px] left-0 w-0 group-hover:w-full h-px bg-accent transition-all duration-300 ease-in-out"
                  aria-hidden="true"
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ── MOBILE TICKER STRIP (below nav, mobile only) ── */}
      <div
        className="fixed top-[56px] left-0 right-0 z-40 md:hidden bg-base border-b border-line overflow-hidden"
        style={{ height: "28px" }}
      >
        <div className="h-full flex items-center">
          <MobileTicker />
        </div>
      </div>

      {/* ── MOBILE MENU DRAWER ── */}
      <motion.div
        initial={false}
        animate={mobileOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.32, 0, 0.67, 0] }}
        className="fixed left-0 right-0 z-40 bg-surface border-b border-line overflow-hidden md:hidden"
        style={{ top: "84px" }}
      >
        <nav className="flex flex-col py-2" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <MobileNavLink
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </MobileNavLink>
          ))}
          <MobileNavLink href="/#social-trust" onClick={() => setMobileOpen(false)}>
            Reviews
          </MobileNavLink>
        </nav>
      </motion.div>

      {/* ── SPACER so page content clears the fixed nav ── */}
      {/* Mobile: nav (56) + ticker strip (28) = 84px; desktop: 56px */}
      <div className="md:hidden" style={{ height: "84px" }} aria-hidden="true" />
      <div className="hidden md:block" style={{ height: "56px" }} aria-hidden="true" />
    </>
  );
}

/* ── NAV LINK with ruled underline micro-detail ── */
function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="relative group font-body text-muted hover:text-ink uppercase tracking-[0.12em] transition-colors duration-200"
      style={{ fontSize: "11px" }}
    >
      {children}
      <span
        className="absolute bottom-[-3px] left-0 w-0 group-hover:w-full h-px bg-accent transition-all duration-300 ease-in-out"
        aria-hidden="true"
      />
    </Link>
  );
}

/* ── MOBILE NAV LINK ── */
function MobileNavLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="relative group flex items-center px-6 py-4 font-display text-ink hover:text-accent transition-colors duration-200 border-b border-line/40"
      style={{ fontSize: "22px", letterSpacing: "0.04em" }}
    >
      {children}
      <span
        className="absolute bottom-0 left-0 w-0 group-hover:w-full h-px bg-accent transition-all duration-300 ease-in-out"
        aria-hidden="true"
      />
    </Link>
  );
}

/* ── MOBILE TICKER (simpler, CSS animation) ── */
function MobileTicker() {
  const text = "100% Cotton — Free shipping ₹999+ — Cash on delivery — 7-day returns   ·   ";
  return (
    <div className="flex whitespace-nowrap animate-[ticker_18s_linear_infinite]">
      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
      <span
        className="font-body text-muted uppercase tracking-[0.1em] pr-8"
        style={{ fontSize: "10px" }}
      >
        {text}
        {text}
      </span>
    </div>
  );
}