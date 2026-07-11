"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/LanguageContext";
import { Logo, Icon } from "@/components/Icons";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export function HeaderV2() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#apartments", label: t.nav.apartments },
    { href: "#amenities", label: t.nav.amenities },
    { href: "#gallery", label: t.nav.gallery },
    { href: "#payment", label: t.nav.payment },
    { href: "#location", label: t.nav.location },
  ];

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(10,21,36,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid var(--v2-line)" : "1px solid transparent",
        paddingBlock: scrolled ? "0.65rem" : "1.1rem",
      }}
    >
      <div className="v2-container flex items-center justify-between">
        <a href="#top" aria-label="SES Mansion">
          <Logo className="h-11 w-auto" />
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium transition-colors"
              style={{ color: "var(--v2-cream)" }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#contact" className="v2-btn v2-btn-primary hidden !px-5 !py-2.5 !text-sm sm:inline-flex">
            {t.cta.primary}
          </a>
          <LanguageSwitcher />
          <button type="button" className="lg:hidden" style={{ color: "var(--v2-cream)" }} onClick={() => setOpen(true)} aria-label="Menu">
            <Icon name="menu" className="h-7 w-7" />
          </button>
        </div>
      </div>

      <div className={`fixed inset-0 z-50 lg:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!open}>
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
          style={{ background: "rgba(6,14,26,0.8)", backdropFilter: "blur(4px)" }}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col p-7 transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
          style={{ background: "var(--v2-surface)" }}
        >
          <div className="mb-8 flex items-center justify-between">
            <Logo className="h-11 w-auto" />
            <button type="button" onClick={() => setOpen(false)} aria-label="Close" style={{ color: "var(--v2-cream)" }}>
              <Icon name="close" className="h-7 w-7" />
            </button>
          </div>
          <nav className="flex flex-col">
            {[...links, { href: "#contact", label: t.nav.contact }].map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3.5 text-lg font-medium"
                style={{ color: "var(--v2-cream)", borderBottom: "1px solid var(--v2-line)" }}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a href="#contact" onClick={() => setOpen(false)} className="v2-btn v2-btn-primary mt-8">
            {t.cta.primary}
          </a>
        </div>
      </div>
    </header>
  );
}
