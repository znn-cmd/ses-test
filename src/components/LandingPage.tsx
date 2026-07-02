"use client";

import { LanguageProvider } from "@/lib/LanguageContext";
import { useReveal } from "@/lib/useReveal";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Apartments } from "./Apartments";
import { Gallery } from "./Gallery";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { FloatingActions } from "./FloatingActions";
import { About, Amenities, Campaign, Location, Payment, Prices, Stats } from "./Sections";

function Content() {
  useReveal();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Apartments />
        <Amenities />
        <Gallery />
        <Payment />
        <Campaign />
        <Prices />
        <Location />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}

export function LandingPage() {
  return (
    <LanguageProvider>
      <Content />
    </LanguageProvider>
  );
}
