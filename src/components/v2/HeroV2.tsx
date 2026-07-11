"use client";

import Image from "next/image";
import { useLang } from "@/lib/LanguageContext";
import { Icon } from "@/components/Icons";

export function HeroV2() {
  const { t } = useLang();

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/images/exterior/ext-2.jpg" alt="SES Mansion" fill priority sizes="100vw" className="object-cover" />
        {/* Legibility scrim — keeps the render visible while making text readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(10,21,36,0.96) 0%, rgba(10,21,36,0.78) 34%, rgba(10,21,36,0.28) 62%, rgba(10,21,36,0) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-40"
          style={{ background: "linear-gradient(to top, var(--v2-bg), transparent)" }}
        />
      </div>

      <div className="v2-container relative pt-28 pb-20">
        <div className="max-w-2xl">
          <span className="v2-kicker">{t.hero.brandTag}</span>

          <h1
            className="v2-head mt-6 uppercase"
            style={{ fontWeight: 900, lineHeight: 0.9, letterSpacing: "-0.02em" }}
          >
            <span
              className="block"
              style={{ fontSize: "clamp(3.5rem, 11vw, 8rem)", color: "var(--v2-gold-bright)" }}
            >
              {t.hero.title1}
            </span>
            <span
              className="block"
              style={{ fontSize: "clamp(3.5rem, 11vw, 8rem)", color: "var(--v2-gold-bright)" }}
            >
              {t.hero.title2}
            </span>
          </h1>

          <div className="mt-6 flex items-center gap-4">
            <span className="h-px w-12" style={{ background: "var(--v2-line-strong)" }} />
            <p
              className="v2-head uppercase"
              style={{ fontWeight: 600, fontSize: "clamp(1.05rem, 2.2vw, 1.6rem)", color: "var(--v2-cream)" }}
            >
              {t.hero.subtitle}
            </p>
          </div>

          <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium sm:text-base" style={{ color: "var(--v2-cream)" }}>
            {t.hero.bullets.map((b, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--v2-gold)" }} />
                {b}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="#contact" className="group v2-btn v2-btn-primary">
              {t.cta.primary}
              <Icon name="arrowRight" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#apartments" className="v2-btn v2-btn-ghost">
              {t.cta.secondary}
            </a>
          </div>
        </div>
      </div>

      <a
        href="#stats"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
        style={{ color: "var(--v2-gold-bright)" }}
      >
        <span className="v2-head text-[0.65rem] font-semibold uppercase tracking-[0.3em]">{t.hero.scroll}</span>
        <Icon name="arrowDown" className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}
