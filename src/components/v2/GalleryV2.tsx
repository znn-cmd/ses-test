"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLang } from "@/lib/LanguageContext";
import { Icon } from "@/components/Icons";
import { SectionHead } from "./uiV2";

type GalleryTab = "exterior" | "infrastructure" | "apartments";

const exterior = [
  "/images/exterior/ext-2.jpg",
  "/images/exterior/ext-1.jpg",
  "/images/exterior/ext-3.jpg",
  "/images/exterior/ext-7.jpg",
  "/images/exterior/ext-4.jpg",
  "/images/exterior/ext-5.jpg",
  "/images/exterior/ext-6.jpg",
];

const infrastructure = [
  "/images/infrastructure/infra-07-lobi-1.jpg",
  "/images/infrastructure/infra-08-lobi-2.jpg",
  "/images/infrastructure/infra-09-lobi-3.jpg",
  "/images/infrastructure/infra-10-lobi-4.jpg",
  "/images/infrastructure/infra-11-lobi-5.jpg",
  "/images/infrastructure/infra-01-fitness-1.jpg",
  "/images/infrastructure/infra-02-fitness-2.jpg",
  "/images/infrastructure/infra-03-fitness-3.jpg",
  "/images/infrastructure/infra-04-hamam-1.jpg",
  "/images/infrastructure/infra-05-hamam-2.jpg",
  "/images/infrastructure/infra-15-spa-1.jpg",
  "/images/infrastructure/infra-16-spa-2.jpg",
  "/images/infrastructure/infra-18-cocuk-oyun-alani-1.jpg",
  "/images/infrastructure/infra-19-cocuk-oyun-alani-2.jpg",
];

const apartments = [
  "/images/apartments/apt-01-1-salon-1.jpg",
  "/images/apartments/apt-02-2-salon-2.jpg",
  "/images/apartments/apt-03-3-salon-3.jpg",
  "/images/apartments/apt-04-4-salon-4.jpg",
  "/images/apartments/apt-05-5-salon-5.jpg",
  "/images/apartments/apt-06-10-mutfak-3.jpg",
  "/images/apartments/apt-07-11-ebeveyn-yatak-odasi-1.jpg",
  "/images/apartments/apt-08-12-ebeveyn-yatak-odasi-2.jpg",
  "/images/apartments/apt-09-13-ebeveyn-yatak-odasi-3.jpg",
  "/images/apartments/apt-10-14-ebeveyn-yatak-odasi-4.jpg",
  "/images/apartments/apt-11-15-cocuk-yatak-odasi-1.jpg",
  "/images/apartments/apt-12-16-cocuk-yatak-odasi-2.jpg",
  "/images/apartments/apt-14-18-oturma-odasi-1.jpg",
  "/images/apartments/apt-15-19-oturma-odasi-2.jpg",
  "/images/apartments/apt-17-21-banyo-1.jpg",
  "/images/apartments/apt-18-22-banyo-2.jpg",
];

const galleryByTab: Record<GalleryTab, string[]> = {
  exterior,
  infrastructure,
  apartments,
};

const tabs: GalleryTab[] = ["exterior", "infrastructure", "apartments"];

export function GalleryV2() {
  const { t } = useLang();
  const [tab, setTab] = useState<GalleryTab>("exterior");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const images = galleryByTab[tab];

  useEffect(() => {
    setLightbox(null);
  }, [tab]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === "ArrowLeft") setLightbox((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, images.length]);

  return (
    <section id="gallery" className="v2-section">
      <div className="v2-container">
        <SectionHead kicker={t.gallery.kicker} title={t.gallery.title} sub={t.gallery.subtitle} center />

        <div className="reveal mt-8 flex justify-center">
          <div
            className="inline-flex max-w-full flex-wrap justify-center rounded-full p-1"
            style={{ border: "1px solid var(--v2-line-strong)", background: "var(--v2-surface)" }}
          >
            {tabs.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className="v2-head rounded-full px-4 py-2.5 text-sm font-semibold transition-all sm:px-6"
                style={{
                  background: tab === key ? "var(--v2-gold)" : "transparent",
                  color: tab === key ? "var(--v2-bg)" : "var(--v2-cream)",
                }}
              >
                {t.gallery.tabs[key]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[240px] sm:gap-4 lg:grid-cols-4">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setLightbox(i)}
              className={`group relative overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2" : ""}`}
              style={{ border: "1px solid var(--v2-line)" }}
            >
              <Image src={src} alt="" fill sizes="(max-width:1024px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 transition-colors duration-300 group-hover:bg-black/25" />
            </button>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" style={{ background: "rgba(6,14,26,0.95)", backdropFilter: "blur(10px)" }} onClick={() => setLightbox(null)}>
          <button type="button" className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full" style={{ border: "1px solid var(--v2-line-strong)", color: "var(--v2-cream)" }} onClick={() => setLightbox(null)} aria-label="Close">
            <Icon name="close" className="h-6 w-6" />
          </button>
          <button type="button" className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full sm:left-8" style={{ border: "1px solid var(--v2-line-strong)", color: "var(--v2-cream)" }} onClick={(e) => { e.stopPropagation(); setLightbox((i) => (i === null ? i : (i - 1 + images.length) % images.length)); }} aria-label="Previous">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <div className="relative h-[80vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={images[lightbox]} alt="" fill sizes="90vw" className="object-contain" />
          </div>
          <button type="button" className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full sm:right-8" style={{ border: "1px solid var(--v2-line-strong)", color: "var(--v2-cream)" }} onClick={(e) => { e.stopPropagation(); setLightbox((i) => (i === null ? i : (i + 1) % images.length)); }} aria-label="Next">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>
      )}
    </section>
  );
}
