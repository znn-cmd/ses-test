"use client";

import { CONTACT } from "@/lib/content";
import { useLang } from "@/lib/LanguageContext";
import { Logo, Icon } from "./Icons";

export function Footer() {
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
    <footer className="border-t border-gold/15 bg-navy-950 pt-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 pb-12 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <span className="text-gold">
              <Logo />
            </span>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{t.footer.tagline}</p>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold-light">
              {t.footer.quickLinks}
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-muted transition-colors hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold-light">
              {t.footer.contactsTitle}
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={`tel:+${CONTACT.phoneHref}`} className="flex items-center gap-3 text-muted transition-colors hover:text-gold">
                  <Icon name="phone" className="h-5 w-5 text-gold" />
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 text-muted transition-colors hover:text-gold">
                  <Icon name="mail" className="h-5 w-5 text-gold" />
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={CONTACT.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted transition-colors hover:text-gold">
                  <Icon name="pin" className="h-5 w-5 text-gold" />
                  Alanya, Kleopatra / Saray
                </a>
              </li>
            </ul>
            <div className="mt-5 flex gap-3">
              <a href={`https://wa.me/${CONTACT.whatsappHref}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold hover:text-navy-950">
                <Icon name="whatsapp" className="h-5 w-5" />
              </a>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold hover:text-navy-950">
                <Icon name="instagram" className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <p className="border-t border-gold/10 py-6 text-xs leading-relaxed text-muted/80">{t.footer.disclaimer}</p>
      </div>

      <div className="border-t border-gold/10 bg-navy-900/50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-muted sm:flex-row sm:px-8">
          <span>
            © {year} SES Mansion · {CONTACT.brand}. {t.footer.rights}
          </span>
          <span className="opacity-70">{t.footer.developer}: {CONTACT.brand}</span>
        </div>
      </div>
    </footer>
  );
}
