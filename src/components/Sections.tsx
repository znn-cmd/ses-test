"use client";

import Image from "next/image";
import { CONTACT } from "@/lib/content";
import { useLang } from "@/lib/LanguageContext";
import { Icon } from "./Icons";
import { SectionHeading, Kicker } from "./ui";

const highlightIcons = ["building", "diamond", "layers", "lock"];

export function Stats() {
  const { t } = useLang();
  return (
    <section id="stats" className="relative z-10 -mt-px border-y border-gold/15 bg-navy-900/80">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-gold/10 sm:grid-cols-4 sm:divide-y-0">
        {t.stats.map((s, i) => (
          <div key={i} className="reveal flex flex-col items-center gap-1 px-4 py-8 text-center sm:py-10">
            <span className="font-heading text-3xl font-extrabold text-gold-gradient sm:text-4xl lg:text-5xl">
              {s.value}
            </span>
            <span className="mt-1 text-xs text-muted sm:text-sm">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function About() {
  const { t } = useLang();
  return (
    <section id="about" className="bg-section py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading kicker={t.about.kicker} title={t.about.title} />
            <p className="reveal mt-5 font-heading text-lg font-semibold text-gold-light">{t.about.lead}</p>
            <div className="reveal mt-5 space-y-4 text-muted">
              {t.about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="reveal mt-7 flex items-start gap-3 rounded-2xl border border-gold/25 bg-panel p-5">
              <Icon name="diamond" className="mt-0.5 h-6 w-6 shrink-0 text-gold" />
              <p className="text-sm text-cream/90">{t.about.note}</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {t.about.highlights.map((h, i) => (
              <div
                key={i}
                className="reveal card-hover flex flex-col gap-3 rounded-2xl border border-gold/20 bg-navy-850/70 p-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/30 bg-navy-800 text-gold">
                  <Icon name={highlightIcons[i % highlightIcons.length]} className="h-6 w-6" />
                </span>
                <h3 className="font-heading text-lg font-bold text-cream">{h.title}</h3>
                <p className="text-sm text-muted">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Amenities() {
  const { t } = useLang();
  return (
    <section id="amenities" className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0">
        <Image src="/images/exterior/ext-7.jpg" alt="" fill sizes="100vw" className="object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950/92 to-navy-950" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading kicker={t.amenities.kicker} title={t.amenities.title} subtitle={t.amenities.subtitle} center />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.amenities.groups.map((g, i) => (
            <div
              key={i}
              className={`reveal card-hover rounded-2xl border border-gold/20 bg-navy-850/80 p-7 backdrop-blur-sm ${
                i === t.amenities.groups.length - 1 && t.amenities.groups.length % 3 === 2 ? "lg:col-span-1" : ""
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-gold/30 bg-navy-800 text-gold">
                  <Icon name={g.icon} className="h-7 w-7" />
                </span>
                <h3 className="font-heading text-xl font-bold text-cream">{g.title}</h3>
              </div>
              <ul className="mt-5 space-y-2.5">
                {g.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-sm text-muted">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="reveal mx-auto mt-10 max-w-2xl text-center text-sm italic text-gold-light">{t.amenities.note}</p>
      </div>
    </section>
  );
}

const stepIcons = ["percent", "calendar", "crane", "key", "doc"];

export function Payment() {
  const { t } = useLang();
  return (
    <section id="payment" className="bg-section py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading kicker={t.payment.kicker} title={t.payment.title} subtitle={t.payment.subtitle} center />

        <div className="mx-auto mt-14 max-w-3xl">
          {t.payment.steps.map((s, i) => (
            <div key={i} className="reveal relative flex gap-5 pb-8 last:pb-0">
              {i < t.payment.steps.length - 1 && (
                <span className="absolute left-7 top-14 h-[calc(100%-3.5rem)] w-px bg-gradient-to-b from-gold/50 to-gold/5" />
              )}
              <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-navy-800 text-gold">
                <Icon name={stepIcons[i % stepIcons.length]} className="h-6 w-6" />
              </span>
              <div className="flex flex-1 items-center justify-between gap-4 rounded-2xl border border-gold/20 bg-navy-850/70 px-6 py-4">
                <div>
                  <h3 className="font-heading text-lg font-bold text-cream">{s.title}</h3>
                  <p className="mt-1 text-sm text-muted">{s.desc}</p>
                </div>
                <span className="font-heading text-3xl font-extrabold text-gold/30">{s.step}</span>
              </div>
            </div>
          ))}
        </div>

        <p className="reveal mx-auto mt-8 max-w-2xl text-center text-sm text-muted">{t.payment.note}</p>
      </div>
    </section>
  );
}

export function Campaign() {
  const { t } = useLang();
  const c = t.campaign;
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-navy-800/70 to-navy-950 p-1">
          <div className="rounded-[calc(1.5rem-4px)] bg-navy-900/60 p-6 sm:p-10">
            <Kicker>{c.kicker}</Kicker>
            <h2 className="mt-4 font-heading text-2xl font-extrabold uppercase tracking-tight text-cream sm:text-3xl lg:text-4xl">
              {c.title}
            </h2>
            <p className="mt-2 text-sm text-gold-light sm:text-base">{c.subtitle}</p>

            {/* Desktop table */}
            <div className="mt-8 hidden overflow-hidden rounded-2xl border border-gold/20 md:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-navy-800/80 text-cream">
                    <th className="p-4 font-heading font-semibold" />
                    {c.colHeaders.map((h, i) => (
                      <th key={i} className="p-4 font-heading font-semibold text-gold-light">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.cells.map((row, ri) => (
                    <tr key={ri} className="border-t border-gold/10 odd:bg-navy-850/40">
                      <td className="p-4 font-heading font-bold text-cream">{c.rowLabels[ri]}</td>
                      {row.map((cell, ci) => (
                        <td key={ci} className={`p-4 ${ci === 0 && ri === 0 ? "text-muted" : "font-semibold text-gold"}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="mt-8 space-y-4 md:hidden">
              {c.cells.map((row, ri) => (
                <div key={ri} className="rounded-2xl border border-gold/20 bg-navy-850/60 p-5">
                  <h4 className="font-heading text-lg font-bold text-cream">{c.rowLabels[ri]}</h4>
                  <dl className="mt-3 space-y-2 text-sm">
                    {row.map((cell, ci) => (
                      <div key={ci} className="flex justify-between gap-4 border-b border-gold/10 pb-2 last:border-0">
                        <dt className="text-muted">{c.colHeaders[ci]}</dt>
                        <dd className="text-right font-semibold text-gold">{cell}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-gold/30 bg-gold/10 p-5">
              <Icon name="check" className="mt-0.5 h-6 w-6 shrink-0 text-gold" />
              <div>
                <p className="font-heading font-bold text-cream">{c.bonusTitle}</p>
                <p className="mt-1 text-sm text-cream/90">{c.bonus}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Prices() {
  const { t } = useLang();
  return (
    <section className="bg-section py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading kicker={t.prices.kicker} title={t.prices.title} subtitle={t.prices.subtitle} center />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.apartments.types.map((ap, i) => (
            <div
              key={i}
              className="reveal card-hover flex flex-col gap-2 rounded-2xl border border-gold/20 bg-navy-850/70 p-6"
            >
              <div className="flex items-center gap-2">
                <span className="font-heading text-2xl font-extrabold text-cream">{ap.code}</span>
                {ap.badge && (
                  <span className="rounded-full border border-gold/40 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wider text-gold">
                    {ap.badge}
                  </span>
                )}
              </div>
              <span className="text-xs text-muted">{ap.name}</span>
              <span className="mt-auto pt-3 text-[0.7rem] uppercase tracking-wider text-muted">{t.prices.fromWord}</span>
              <span className="font-heading text-xl font-bold text-gold">{ap.priceFrom}</span>
            </div>
          ))}
          <div className="reveal flex flex-col justify-center gap-3 rounded-2xl border border-dashed border-gold/40 bg-panel p-6 text-center">
            <p className="text-sm text-cream/90">{t.contact.lead}</p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-navy-950 transition-colors hover:bg-gold-light"
            >
              {t.cta.priceList}
            </a>
          </div>
        </div>

        <p className="reveal mx-auto mt-8 max-w-2xl text-center text-xs text-muted">{t.prices.disclaimer}</p>
      </div>
    </section>
  );
}

const locationIcons = ["pin", "wave", "walk", "city"];

export function Location() {
  const { t } = useLang();
  return (
    <section id="location" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading kicker={t.location.kicker} title={t.location.title} />
            <p className="reveal mt-5 text-muted">{t.location.lead}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {t.location.features.map((f, i) => (
                <div key={i} className="reveal flex gap-3 rounded-2xl border border-gold/20 bg-navy-850/60 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-navy-800 text-gold">
                    <Icon name={locationIcons[i % locationIcons.length]} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold text-cream">{f.title}</h3>
                    <p className="mt-0.5 text-sm text-muted">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={CONTACT.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal mt-8 inline-flex items-center gap-2 rounded-full border border-gold/50 px-6 py-3 text-sm font-semibold text-cream transition-all hover:border-gold hover:bg-gold/10"
            >
              <Icon name="pin" className="h-5 w-5 text-gold" />
              {t.location.mapCta}
            </a>
          </div>

          <div className="reveal overflow-hidden rounded-3xl border border-gold/25 bg-navy-850 shadow-2xl shadow-black/40">
            <iframe
              title={t.location.mapTitle}
              src={CONTACT.mapEmbed}
              className="h-[320px] w-full sm:h-full sm:min-h-[440px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ border: 0, filter: "grayscale(0.3) contrast(1.05)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
