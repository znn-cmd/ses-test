"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLang } from "@/lib/LanguageContext";
import { Icon } from "./Icons";
import { SectionHeading } from "./ui";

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

const galleryByTab: Record<GalleryTab, string[]> = {
  exterior,
  infrastructure,
  apartments,
};

const tabs: GalleryTab[] = ["exterior", "infrastructure", "apartments"];

export function Gallery() {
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
    <section id="gallery" className="bg-section py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading kicker={t.gallery.kicker} title={t.gallery.title} subtitle={t.gallery.subtitle} center />

        <div className="reveal mt-8 flex justify-center">
          <div className="inline-flex max-w-full flex-wrap justify-center rounded-full border border-gold/30 bg-navy-850 p-1">
            {tabs.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-all sm:px-6 ${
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
