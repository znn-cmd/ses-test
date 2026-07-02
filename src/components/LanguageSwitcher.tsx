"use client";

import { useEffect, useRef, useState } from "react";
import { LANGS } from "@/lib/content";
import { useLang } from "@/lib/LanguageContext";
import { Icon } from "./Icons";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = LANGS.find((l) => l.code === lang) ?? LANGS[0];

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Language"
        className="flex items-center gap-1.5 rounded-full border border-gold/40 bg-navy-800/60 px-3 py-1.5 text-sm font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
      >
        <span>{current.short}</span>
        <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          className={`absolute z-50 mt-2 min-w-[9rem] overflow-hidden rounded-xl border border-gold/30 bg-navy-850 shadow-2xl shadow-black/50 ${compact ? "left-0" : "right-0"}`}
        >
          {LANGS.map((l) => (
            <li key={l.code} role="option" aria-selected={l.code === lang}>
              <button
                type="button"
                onClick={() => {
                  setLang(l.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-navy-700 ${
                  l.code === lang ? "text-gold" : "text-cream"
                }`}
              >
                <span>{l.label}</span>
                <span className="text-xs font-semibold tracking-wide opacity-70">{l.short}</span>
                {l.code === lang && <Icon name="check" className="ml-1 h-4 w-4 text-gold" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
