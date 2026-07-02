"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLang } from "@/lib/LanguageContext";
import { Icon } from "./Icons";
import { SectionHeading } from "./ui";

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

export function Gallery() {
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
    <section id="gallery" className="bg-section py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading kicker={t.gallery.kicker} title={t.gallery.title} subtitle={t.gallery.subtitle} center />

        <div className="reveal mt-8 flex justify-center">
          <div className="inline-flex rounded-full border border-gold/30 bg-navy-850 p-1">
            {(["exterior", "interior"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                  tab === key ? "bg-gold text-navy-950" : "text-cream/80 hover:text-gold"
                }`}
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
              className={`group relative overflow-hidden rounded-2xl border border-gold/15 ${
                i === 0 ? "col-span-2 row-span-2" : ""
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-navy-950/0 transition-colors duration-300 group-hover:bg-navy-950/30" />
              <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-navy-950/60 text-gold opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </span>
            </button>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/95 p-4 backdrop-blur-md"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-cream transition-colors hover:text-gold"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <Icon name="close" className="h-6 w-6" />
          </button>
          <button
            type="button"
            className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-cream transition-colors hover:text-gold sm:left-8"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((i) => (i === null ? i : (i - 1 + images.length) % images.length));
            }}
            aria-label="Previous"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <div className="relative h-[80vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={images[lightbox]} alt="" fill sizes="90vw" className="object-contain" />
          </div>
          <button
            type="button"
            className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-cream transition-colors hover:text-gold sm:right-8"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((i) => (i === null ? i : (i + 1) % images.length));
            }}
            aria-label="Next"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>
      )}
    </section>
  );
}
