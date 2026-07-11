"use client";

import { LanguageProvider } from "@/lib/LanguageContext";
import { useReveal } from "@/lib/useReveal";
import { FloatingActions } from "@/components/FloatingActions";
import { HeaderV2 } from "./HeaderV2";
import { HeroV2 } from "./HeroV2";
import { ApartmentsV2 } from "./ApartmentsV2";
import { GalleryV2 } from "./GalleryV2";
import { ContactV2 } from "./ContactV2";
import { FooterV2 } from "./FooterV2";
import { AboutV2, AmenitiesV2, CampaignV2, LocationV2, PaymentV2, PricesV2, StatsV2 } from "./SectionsV2";

function Content() {
  useReveal();
  return (
    <>
      <HeaderV2 />
      <main>
        <HeroV2 />
        <StatsV2 />
        <AboutV2 />
        <ApartmentsV2 />
        <AmenitiesV2 />
        <GalleryV2 />
        <PaymentV2 />
        <CampaignV2 />
        <PricesV2 />
        <LocationV2 />
        <ContactV2 />
      </main>
      <FooterV2 />
      <FloatingActions />
    </>
  );
}

export function LandingV2() {
  return (
    <LanguageProvider>
      <Content />
    </LanguageProvider>
  );
}
