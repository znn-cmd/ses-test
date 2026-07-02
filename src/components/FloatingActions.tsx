"use client";

import { useEffect, useState } from "react";
import { CONTACT } from "@/lib/content";
import { useLang } from "@/lib/LanguageContext";
import { Icon } from "./Icons";

export function FloatingActions() {
  const { t } = useLang();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 transition-all duration-500 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <a
        href={`https://wa.me/${CONTACT.whatsappHref}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.cta.whatsapp}
        className="group flex items-center gap-3 rounded-full bg-gold py-3 pl-4 pr-5 font-semibold text-navy-950 shadow-lg shadow-gold/25 transition-all hover:bg-gold-light"
      >
        <Icon name="whatsapp" className="h-6 w-6" />
        <span className="hidden text-sm sm:inline">{t.cta.whatsapp}</span>
      </a>
    </div>
  );
}
