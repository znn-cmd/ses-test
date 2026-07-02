"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/LanguageContext";
import { Logo, Icon } from "./Icons";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const links: { href: string; label: string }[] = [
    { href: "#about", label: t.nav.about },
    { href: "#apartments", label: t.nav.apartments },
    { href: "#amenities", label: t.nav.amenities },
    { href: "#gallery", label: t.nav.gallery },
    { href: "#payment", label: t.nav.payment },
    { href: "#location", label: t.nav.location },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-gold/15 bg-navy-950/85 py-3 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="text-gold" aria-label="SES Mansion">
          <Logo />
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-sm font-medium text-cream/80 transition-colors hover:text-gold after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-navy-950 transition-all hover:bg-gold-light hover:shadow-lg hover:shadow-gold/30 sm:inline-flex"
          >
            {t.cta.primary}
          </a>
          <LanguageSwitcher />
          <button
            type="button"
            className="text-cream lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Menu"
          >
            <Icon name="menu" className="h-7 w-7" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <div
          className={`absolute inset-0 bg-navy-950/80 backdrop-blur-sm transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-navy-900 p-7 shadow-2xl transition-transform duration-400 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="mb-8 flex items-center justify-between">
            <span className="text-gold">
              <Logo />
            </span>
            <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close" className="text-cream">
              <Icon name="close" className="h-7 w-7" />
            </button>
          </div>
          <nav className="flex flex-col gap-1">
            {[...links, { href: "#contact", label: t.nav.contact }].map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-gold/10 py-3.5 text-lg font-medium text-cream/90 transition-colors hover:text-gold"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-8 rounded-full bg-gold px-5 py-3.5 text-center text-base font-bold text-navy-950"
          >
            {t.cta.primary}
          </a>
        </div>
      </div>
    </header>
  );
}
