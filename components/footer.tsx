"use client";

import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Drops", href: "/#product-catalog" },
  { label: "Design Stories", href: "/#design-stories" },
  { label: "Real Wear", href: "/#real-wear" },
];

const LEGAL_LINKS = [
  { label: "Returns", href: "/returns" },
  { label: "Shipping", href: "/shipping" },
  { label: "Privacy", href: "/privacy" },
];

export default function Footer() {
  return (
    <footer className="bg-base border-t border-line">
      {/* Top rule — full bleed separator */}
      <div className="w-full h-px bg-line" />

      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8">
          {/* Left column — brand identity */}
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="group inline-block w-fit relative"
              aria-label="threads home"
            >
              <span className="font-display text-ink text-[28px] leading-none tracking-wide uppercase block">
                THREADS
              </span>
              <span
                className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full"
                aria-hidden="true"
              />
            </Link>

            <p className="font-body text-muted text-[11px] tracking-[0.12em] uppercase">
              Est. 2024 &mdash; Born in India
            </p>

            <p className="font-body text-ink/70 text-[15px] leading-relaxed max-w-xs text-pretty mt-2">
              Four prints this season. Cotton that holds its shape. Graphics
              that hold their own. That&rsquo;s the whole pitch.
            </p>

            <p className="font-display text-accent text-[22px] tracking-wide uppercase mt-2">
              we sell style
            </p>
          </div>

          {/* Right column — links + legal */}
          <div className="flex flex-col gap-8 md:items-end">
            {/* Nav links */}
            <nav aria-label="Footer navigation">
              <ul className="flex flex-col gap-3">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group relative inline-block font-body text-ink/80 text-[13px] tracking-[0.06em] uppercase hover:text-ink transition-colors duration-200"
                    >
                      {link.label}
                      <span
                        className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Legal links */}
            <div className="flex flex-col gap-2 md:items-end">
              <ul className="flex flex-wrap gap-x-4 gap-y-1 md:justify-end">
                {LEGAL_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group relative inline-block font-body text-muted text-[11px] tracking-[0.08em] uppercase hover:text-ink/70 transition-colors duration-200"
                    >
                      {link.label}
                      <span
                        className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="font-body text-muted text-[11px] leading-relaxed md:text-right mt-1">
                &copy; {new Date().getFullYear()} Threads. All rights reserved.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom rule + sign-off */}
        <div className="mt-12 pt-6 border-t border-line flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="font-body text-muted text-[11px] tracking-[0.06em] uppercase">
            100% Combed Cotton &mdash; 240gsm &mdash; Screen Print / DTG
          </p>
          <p className="font-body text-muted text-[11px] tracking-[0.06em]">
            Wear what you mean.
          </p>
        </div>
      </div>
    </footer>
  );
}