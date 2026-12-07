"use client";

import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { siteContent } from "@/data/content";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#120A10]/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-md pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2E93]"
        >
          <span className="font-display inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[#FF2E93] text-lg leading-none text-[#120A10]">
            {siteContent.nav.monogram}
          </span>
          <span className="font-display text-xl tracking-tight text-white">
            {siteContent.nav.brandName}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {siteContent.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[#DFCAD6] transition-colors hover:text-[#FF2E93] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2E93]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteContent.hero.primaryCta.href}
            download
            className="ml-2 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FF2E93] px-4 text-sm font-bold text-[#120A10] transition-transform hover:-translate-y-0.5 hover:bg-[#ff4da3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2E93]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{siteContent.hero.primaryCta.label}</span>
          </a>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-[#1C1018] text-white transition-colors hover:border-[#FF2E93] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2E93] md:hidden"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Compact mobile drawer */}
      {open && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#120A10] px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {siteContent.nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center justify-between rounded-lg px-3 text-base font-medium text-white transition-colors hover:bg-[#1C1018] hover:text-[#FF2E93] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2E93]"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[#FF2E93]" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
