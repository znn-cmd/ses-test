"use client";

import { useState } from "react";
import Image from "next/image";
import { useLang } from "@/lib/LanguageContext";
import type { ApartmentType } from "@/lib/content";
import { Icon } from "./Icons";
import { SectionHeading } from "./ui";

const typeImages = [
  "/images/interior/kitchen.jpg",
  "/images/interior/living.jpg",
  "/images/interior/bedroom2.jpg",
  "/images/interior/bedroom.jpg",
  "/images/interior/int-5.jpg",
  "/images/interior/int-12.jpg",
  "/images/interior/int-20.jpg",
];

function ApartmentCard({ ap, image }: { ap: ApartmentType; image: string }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <div className="reveal card-hover flex flex-col overflow-hidden rounded-3xl border border-gold/20 bg-navy-850/70">
      <div className="relative h-52 overflow-hidden">
        <Image
          src={image}
          alt={`${ap.code} — ${ap.name}`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-lg bg-gold px-3 py-1.5 font-heading text-lg font-extrabold leading-none text-navy-950">
            {ap.code}
          </span>
          {ap.badge && (
            <span className="rounded-lg border border-gold/60 bg-navy-950/70 px-2.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-wider text-gold backdrop-blur-sm">
              {ap.badge}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-lg font-bold text-cream">{ap.name}</h3>
        <p className="mt-2 text-sm text-muted">{ap.desc}</p>

        <div className="mt-5 flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Icon name="ruler" className="h-4 w-4 text-gold" />
            <span className="text-cream">
              {ap.gross} <span className="text-xs text-muted">{t.apartments.grossLabel}</span>
            </span>
          </div>
          {ap.net && (
            <div className="flex items-center gap-2">
              <span className="h-4 w-px bg-gold/30" />
              <span className="text-cream">
                {ap.net} <span className="text-xs text-muted">{t.apartments.netLabel}</span>
              </span>
            </div>
          )}
        </div>

        <div className="mt-5 flex items-end justify-between border-t border-gold/15 pt-5">
          <div>
            <span className="block text-[0.65rem] uppercase tracking-wider text-muted">{t.apartments.fromLabel}</span>
            <span className="font-heading text-2xl font-extrabold text-gold">{ap.priceFrom}</span>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-4 py-2 text-xs font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
          >
            {open ? t.apartments.closeLabel : t.apartments.detailsLabel}
            <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>

        <div
          className={`grid transition-all duration-500 ease-out ${
            open ? "mt-5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <ul className="space-y-1.5 rounded-xl border border-gold/15 bg-navy-900/60 p-4 text-sm">
              {ap.details.map((d, i) =>
                d.endsWith(":") ? (
                  <li key={i} className="pt-2 font-heading text-xs font-bold uppercase tracking-wider text-gold first:pt-0">
                    {d}
                  </li>
                ) : (
                  <li key={i} className="flex items-start gap-2 text-muted">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold/60" />
                    {d}
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Apartments() {
  const { t } = useLang();
  return (
    <section id="apartments" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker={t.apartments.kicker}
          title={t.apartments.title}
          subtitle={t.apartments.subtitle}
          center
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.apartments.types.map((ap, i) => (
            <ApartmentCard key={i} ap={ap} image={typeImages[i % typeImages.length]} />
          ))}
        </div>

        <p className="reveal mx-auto mt-10 max-w-2xl text-center text-sm italic text-gold-light">
          {t.apartments.note}
        </p>
      </div>
    </section>
  );
}
