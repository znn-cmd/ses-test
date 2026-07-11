"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLang } from "@/lib/LanguageContext";
import { Icon } from "@/components/Icons";
import { SectionHead } from "./uiV2";

const exterior = [
  "/images/exterior/ext-2.jpg",
  "/images/exterior/ext-1.jpg",
  "/images/exterior/ext-3.jpg",
  "/images/exterior/ext-7.jpg",
  "/images/exterior/ext-4.jpg",
  "/images/exterior/ext-5.jpg",
  "/images/exterior/ext-6.jpg",
];

const interior = [
  "/images/interior/living.jpg",
  "/images/interior/lobby.jpg",
  "/images/interior/kitchen.jpg",
  "/images/interior/bedroom.jpg",
  "/images/interior/bedroom2.jpg",
  "/images/interior/hammam.jpg",
  "/images/interior/gym.jpg",
  "/images/interior/bathroom.jpg",
];

export function GalleryV2() {
  const { t } = useLang();
  const [tab, setTab] = useState<"exterior" | "interior">("exterior");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const images = tab === "exterior" ? exterior : interior;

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
          <div className="inline-flex rounded-full p-1" style={{ border: "1px solid var(--v2-line-strong)", background: "var(--v2-surface)" }}>
            {(["exterior", "interior"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className="v2-head rounded-full px-6 py-2.5 text-sm font-semibold transition-all"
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
