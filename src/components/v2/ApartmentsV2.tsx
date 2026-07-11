"use client";

import { useState } from "react";
import Image from "next/image";
import { useLang } from "@/lib/LanguageContext";
import type { ApartmentType } from "@/lib/content";
import { Icon } from "@/components/Icons";
import { SectionHead } from "./uiV2";

const typeImages = [
  "/images/interior/kitchen.jpg",
  "/images/interior/living.jpg",
  "/images/interior/bedroom2.jpg",
  "/images/interior/bedroom.jpg",
  "/images/interior/int-5.jpg",
  "/images/interior/int-12.jpg",
  "/images/interior/int-20.jpg",
];

function Card({ ap, image }: { ap: ApartmentType; image: string }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <div className="reveal v2-card v2-card-hover flex flex-col overflow-hidden">
      <div className="relative h-52 overflow-hidden">
        <Image src={image} alt={`${ap.code} — ${ap.name}`} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-700 hover:scale-105" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, var(--v2-surface), transparent 55%)" }} />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="v2-head rounded-lg px-3 py-1.5 text-lg font-extrabold leading-none" style={{ background: "var(--v2-gold)", color: "var(--v2-bg)" }}>
            {ap.code}
          </span>
          {ap.badge && (
            <span className="v2-head rounded-lg px-2.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-wider" style={{ border: "1px solid var(--v2-line-strong)", background: "rgba(10,21,36,0.7)", color: "var(--v2-gold-bright)" }}>
              {ap.badge}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="v2-head text-lg font-bold" style={{ color: "var(--v2-cream)" }}>
          {ap.name}
        </h3>
        <p className="mt-2 text-sm" style={{ color: "var(--v2-muted)" }}>
          {ap.desc}
        </p>

        <div className="mt-5 flex flex-wrap gap-4 text-sm">
          <span className="flex items-center gap-2" style={{ color: "var(--v2-cream)" }}>
            <Icon name="ruler" className="h-4 w-4" style={{ color: "var(--v2-gold-bright)" }} />
            {ap.gross} <span className="text-xs" style={{ color: "var(--v2-muted)" }}>{t.apartments.grossLabel}</span>
          </span>
          {ap.net && (
            <span className="flex items-center gap-2" style={{ color: "var(--v2-cream)" }}>
              <span className="h-4 w-px" style={{ background: "var(--v2-line)" }} />
              {ap.net} <span className="text-xs" style={{ color: "var(--v2-muted)" }}>{t.apartments.netLabel}</span>
            </span>
          )}
        </div>

        <div className="mt-5 flex items-end justify-between pt-5" style={{ borderTop: "1px solid var(--v2-line)" }}>
          <div>
            <span className="v2-head block text-[0.65rem] uppercase tracking-wider" style={{ color: "var(--v2-muted)" }}>
              {t.apartments.fromLabel}
            </span>
            <span className="v2-head text-2xl font-extrabold" style={{ color: "var(--v2-gold-bright)" }}>
              {ap.priceFrom}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="v2-head inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
            style={{ border: "1px solid var(--v2-line-strong)", color: "var(--v2-cream)" }}
          >
            {open ? t.apartments.closeLabel : t.apartments.detailsLabel}
            <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>

        <div className={`grid transition-all duration-500 ease-out ${open ? "mt-5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
          <div className="overflow-hidden">
            <ul className="space-y-1.5 rounded-xl p-4 text-sm" style={{ border: "1px solid var(--v2-line)", background: "rgba(8,16,30,0.5)" }}>
              {ap.details.map((d, i) =>
                d.endsWith(":") ? (
                  <li key={i} className="v2-head pt-2 text-xs font-bold uppercase tracking-wider first:pt-0" style={{ color: "var(--v2-gold-bright)" }}>
                    {d}
                  </li>
                ) : (
                  <li key={i} className="flex items-start gap-2" style={{ color: "var(--v2-muted)" }}>
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ background: "var(--v2-gold)" }} />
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

export function ApartmentsV2() {
  const { t } = useLang();
  return (
    <section id="apartments" className="v2-section">
      <div className="v2-container">
        <SectionHead kicker={t.apartments.kicker} title={t.apartments.title} sub={t.apartments.subtitle} center />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.apartments.types.map((ap, i) => (
            <Card key={i} ap={ap} image={typeImages[i % typeImages.length]} />
          ))}
        </div>
        <p className="reveal mx-auto mt-10 max-w-2xl text-center text-sm italic" style={{ color: "var(--v2-gold-bright)" }}>
          {t.apartments.note}
        </p>
      </div>
    </section>
  );
}
