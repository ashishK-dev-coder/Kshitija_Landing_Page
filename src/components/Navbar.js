"use client";

import { NAV_LINKS } from "@/lib/content";
import CTAButton from "./CTAButton";
import SmoothScrollLink from "./SmoothScrollLink";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-100/80 bg-white/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 md:px-6 h-12 md:h-14 flex items-center justify-between gap-3">
        <SmoothScrollLink
          href="#hero"
          className="font-bold text-neutral-900 tracking-tight text-base sm:text-lg md:text-xl shrink-0 hover:text-brand transition-colors leading-none"
        >
          Wellness with <span className="text-brand">Kshitija</span>
        </SmoothScrollLink>

        <nav className="hidden md:flex items-center gap-0.5">
          {NAV_LINKS.map((link) => (
            <SmoothScrollLink
              key={link.href}
              href={link.href}
              className="px-2.5 py-1.5 rounded-full text-sm font-medium text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 transition-colors"
            >
              {link.label}
            </SmoothScrollLink>
          ))}
        </nav>

        <div className="hidden md:block shrink-0">
          <CTAButton size="sm" label="Book Free Call" />
        </div>
      </div>
    </header>
  );
}
