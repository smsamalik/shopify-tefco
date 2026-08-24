"use client";

import { useState } from "react";
import Link from "next/link";
import { Lockup } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CTAButton } from "./CTAButton";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionary-type";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const p = (path: string) => `/${locale}${path}`;

  const navLinks = [
    { href: p("/services"), label: dict.nav.services },
    { href: p("/vehicles"), label: dict.nav.vehicles },
    { href: p("/solutions"), label: dict.nav.solutions },
    { href: p("/owner-operators"), label: dict.nav.ownerOperators },
    { href: p("/about"), label: dict.nav.about },
    { href: p("/faq"), label: dict.nav.faq },
    { href: p("/contact"), label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-page flex h-18 items-center justify-between gap-4 py-3">
        <Lockup locale={locale} iconSize={34} wordmarkSize="sm" />

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-ink hover:text-route-blue">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <LanguageSwitcher locale={locale} />
          <CTAButton href={p("/owner-operators/apply")} variant="outline" size="md">
            {dict.cta.joinOperator}
          </CTAButton>
          <CTAButton href={p("/book")} variant="primary" size="md">
            {dict.cta.bookShipment}
          </CTAButton>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <LanguageSwitcher locale={locale} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? dict.nav.close : dict.nav.menu}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-line"
          >
            <span className="sr-only">{open ? dict.nav.close : dict.nav.menu}</span>
            {open ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                <path d="M4 4L16 16M16 4L4 16" stroke="#001D50" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                <path d="M3 5H17M3 10H17M3 15H17" stroke="#001D50" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-white xl:hidden">
          <nav className="container-page flex flex-col gap-1 py-4" aria-label="Mobile">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2.5 text-base font-medium text-ink hover:bg-black/5"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="container-page grid grid-cols-1 gap-2 pb-5">
            <CTAButton href={p("/book")} variant="primary" size="lg" className="w-full">
              {dict.cta.bookShipment}
            </CTAButton>
            <CTAButton href={p("/quote")} variant="outline" size="lg" className="w-full">
              {dict.cta.requestQuote}
            </CTAButton>
            <CTAButton href={p("/owner-operators/apply")} variant="secondary" size="lg" className="w-full">
              {dict.cta.joinOperator}
            </CTAButton>
          </div>
        </div>
      )}
    </header>
  );
}
