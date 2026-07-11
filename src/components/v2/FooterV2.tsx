"use client";

import { CONTACT } from "@/lib/content";
import { useLang } from "@/lib/LanguageContext";
import { Logo, Icon } from "@/components/Icons";

export function FooterV2() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#apartments", label: t.nav.apartments },
    { href: "#amenities", label: t.nav.amenities },
    { href: "#gallery", label: t.nav.gallery },
    { href: "#payment", label: t.nav.payment },
    { href: "#location", label: t.nav.location },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer style={{ borderTop: "1px solid var(--v2-line)", background: "var(--v2-bg)" }}>
      <div className="v2-container pt-16">
        <div className="grid gap-10 pb-12 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <Logo className="h-12 w-auto" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed" style={{ color: "var(--v2-muted)" }}>
              {t.footer.tagline}
            </p>
          </div>
          <div>
            <h4 className="v2-head text-sm font-semibold uppercase tracking-wider" style={{ color: "var(--v2-gold-bright)" }}>
              {t.footer.quickLinks}
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm" style={{ color: "var(--v2-muted)" }}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="v2-head text-sm font-semibold uppercase tracking-wider" style={{ color: "var(--v2-gold-bright)" }}>
              {t.footer.contactsTitle}
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={`tel:+${CONTACT.phoneHref}`} className="flex items-center gap-3" style={{ color: "var(--v2-muted)" }}>
                  <Icon name="phone" className="h-5 w-5" style={{ color: "var(--v2-gold-bright)" }} />
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3" style={{ color: "var(--v2-muted)" }}>
                  <Icon name="mail" className="h-5 w-5" style={{ color: "var(--v2-gold-bright)" }} />
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={CONTACT.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3" style={{ color: "var(--v2-muted)" }}>
                  <Icon name="pin" className="h-5 w-5" style={{ color: "var(--v2-gold-bright)" }} />
                  Alanya, Kleopatra / Saray
                </a>
              </li>
            </ul>
            <div className="mt-5 flex gap-3">
              <a href={`https://wa.me/${CONTACT.whatsappHref}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="v2-icon">
                <Icon name="whatsapp" className="h-5 w-5" />
              </a>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="v2-icon">
                <Icon name="instagram" className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        <p className="py-6 text-xs leading-relaxed" style={{ borderTop: "1px solid var(--v2-line)", color: "var(--v2-muted)" }}>
          {t.footer.disclaimer}
        </p>
      </div>
      <div style={{ borderTop: "1px solid var(--v2-line)", background: "rgba(8,16,30,0.5)" }}>
        <div className="v2-container flex flex-col items-center justify-between gap-2 py-5 text-xs sm:flex-row" style={{ color: "var(--v2-muted)" }}>
          <span>© {year} SES Mansion · {CONTACT.brand}. {t.footer.rights}</span>
          <span className="opacity-70">{t.footer.developer}: {CONTACT.brand}</span>
        </div>
      </div>
    </footer>
  );
}
