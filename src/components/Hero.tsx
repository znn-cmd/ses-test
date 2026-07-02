"use client";

import Image from "next/image";
import { useLang } from "@/lib/LanguageContext";
import { Icon } from "./Icons";

export function Hero() {
  const { t } = useLang();

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden">
      {/* Background render */}
      <div className="absolute inset-0">
        <Image
          src="/images/exterior/ext-2.jpg"
          alt="SES Mansion"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/85 via-navy-950/55 to-navy-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/30 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-16 sm:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.34em] text-gold sm:text-sm">
            <span className="h-px w-10 bg-gold/70" />
            {t.hero.brandTag}
          </span>

          <h1 className="mt-6 font-heading font-black uppercase leading-[0.9] tracking-tight">
            <span className="block text-6xl text-gold-gradient sm:text-7xl lg:text-8xl">
              {t.hero.title1}
            </span>
            <span className="block text-6xl text-gold-gradient sm:text-7xl lg:text-8xl">
              {t.hero.title2}
            </span>
          </h1>

          <div className="mt-6 flex items-center gap-4">
            <span className="h-px w-12 bg-gold/50" />
            <p className="font-heading text-lg font-semibold uppercase tracking-wide text-cream sm:text-2xl">
              {t.hero.subtitle}
            </p>
          </div>

          <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-cream/90 sm:text-base">
            {t.hero.bullets.map((b, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                {b}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 text-base font-bold text-navy-950 transition-all hover:bg-gold-light hover:shadow-xl hover:shadow-gold/30"
            >
              {t.cta.primary}
              <Icon name="arrowRight" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#apartments"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/50 px-8 py-4 text-base font-semibold text-cream transition-all hover:border-gold hover:bg-gold/10"
            >
              {t.cta.secondary}
            </a>
          </div>
        </div>
      </div>

      <a
        href="#stats"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-gold/80 transition-colors hover:text-gold sm:flex"
      >
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em]">{t.hero.scroll}</span>
        <Icon name="arrowDown" className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}
