"use client";

import { CONTACT } from "@/lib/content";
import { useLang } from "@/lib/LanguageContext";
import { Icon } from "@/components/Icons";
import { SectionHead } from "./uiV2";

const highlightIcons = ["building", "diamond", "layers", "lock"];
const stepIcons = ["percent", "calendar", "crane", "key", "doc"];
const locationIcons = ["pin", "wave", "walk", "city"];

export function StatsV2() {
  const { t } = useLang();
  return (
    <section id="stats" className="relative z-10" style={{ borderBlock: "1px solid var(--v2-line)" }}>
      <div className="v2-container grid grid-cols-2 sm:grid-cols-4">
        {t.stats.map((s, i) => (
          <div
            key={i}
            className="reveal flex flex-col items-center gap-1 px-4 py-9 text-center"
            style={{
              borderRight: i % 4 !== 3 ? "1px solid var(--v2-line)" : "none",
              borderBottom: i < 2 ? "1px solid var(--v2-line)" : "none",
            }}
          >
            <span className="v2-head" style={{ fontWeight: 800, fontSize: "clamp(1.9rem,4vw,3rem)", color: "var(--v2-gold-bright)" }}>
              {s.value}
            </span>
            <span className="mt-1 text-xs sm:text-sm" style={{ color: "var(--v2-muted)" }}>
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AboutV2() {
  const { t } = useLang();
  return (
    <section id="about" className="v2-section">
      <div className="v2-container grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHead kicker={t.about.kicker} title={t.about.title} />
          <p className="reveal v2-head mt-5 text-lg font-semibold" style={{ color: "var(--v2-gold-bright)" }}>
            {t.about.lead}
          </p>
          <div className="reveal mt-5 space-y-4" style={{ color: "var(--v2-muted)" }}>
            {t.about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="reveal v2-card mt-7 flex items-start gap-3 p-5">
            <Icon name="diamond" className="mt-0.5 h-6 w-6 shrink-0" style={{ color: "var(--v2-gold-bright)" }} />
            <p className="text-sm" style={{ color: "var(--v2-cream)" }}>
              {t.about.note}
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {t.about.highlights.map((h, i) => (
            <div key={i} className="reveal v2-card v2-card-hover flex flex-col gap-3 p-6">
              <span className="v2-icon">
                <Icon name={highlightIcons[i % highlightIcons.length]} className="h-6 w-6" />
              </span>
              <h3 className="v2-head text-lg font-bold" style={{ color: "var(--v2-cream)" }}>
                {h.title}
              </h3>
              <p className="text-sm" style={{ color: "var(--v2-muted)" }}>
                {h.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AmenitiesV2() {
  const { t } = useLang();
  return (
    <section id="amenities" className="v2-section" style={{ background: "var(--v2-surface)" }}>
      <div className="v2-container">
        <SectionHead kicker={t.amenities.kicker} title={t.amenities.title} sub={t.amenities.subtitle} center />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.amenities.groups.map((g, i) => (
            <div key={i} className="reveal v2-card v2-card-hover p-7" style={{ background: "var(--v2-surface-2)" }}>
              <div className="flex items-center gap-4">
                <span className="v2-icon" style={{ width: "3.5rem", height: "3.5rem" }}>
                  <Icon name={g.icon} className="h-7 w-7" />
                </span>
                <h3 className="v2-head text-xl font-bold" style={{ color: "var(--v2-cream)" }}>
                  {g.title}
                </h3>
              </div>
              <ul className="mt-5 space-y-2.5">
                {g.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--v2-muted)" }}>
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--v2-gold-bright)" }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="reveal mx-auto mt-10 max-w-2xl text-center text-sm italic" style={{ color: "var(--v2-gold-bright)" }}>
          {t.amenities.note}
        </p>
      </div>
    </section>
  );
}

export function PaymentV2() {
  const { t } = useLang();
  return (
    <section id="payment" className="v2-section">
      <div className="v2-container">
        <SectionHead kicker={t.payment.kicker} title={t.payment.title} sub={t.payment.subtitle} center />
        <div className="mx-auto mt-12 max-w-3xl">
          {t.payment.steps.map((s, i) => (
            <div key={i} className="reveal relative flex gap-5 pb-6 last:pb-0">
              {i < t.payment.steps.length - 1 && (
                <span className="absolute left-7 top-14 w-px" style={{ height: "calc(100% - 3.5rem)", background: "var(--v2-line)" }} />
              )}
              <span className="v2-icon relative z-10" style={{ width: "3.5rem", height: "3.5rem", borderRadius: "999px" }}>
                <Icon name={stepIcons[i % stepIcons.length]} className="h-6 w-6" />
              </span>
              <div className="v2-card flex flex-1 items-center justify-between gap-4 px-6 py-4">
                <div>
                  <h3 className="v2-head text-lg font-bold" style={{ color: "var(--v2-cream)" }}>
                    {s.title}
                  </h3>
                  <p className="mt-1 text-sm" style={{ color: "var(--v2-muted)" }}>
                    {s.desc}
                  </p>
                </div>
                <span className="v2-head text-3xl font-extrabold" style={{ color: "rgba(201,162,75,0.35)" }}>
                  {s.step}
                </span>
              </div>
            </div>
          ))}
        </div>
        <p className="reveal mx-auto mt-8 max-w-2xl text-center text-sm" style={{ color: "var(--v2-muted)" }}>
          {t.payment.note}
        </p>
      </div>
    </section>
  );
}

export function CampaignV2() {
  const { t } = useLang();
  const c = t.campaign;
  return (
    <section className="v2-section" style={{ background: "var(--v2-surface)" }}>
      <div className="v2-container">
        <div className="reveal v2-card p-6 sm:p-10" style={{ background: "var(--v2-surface-2)" }}>
          <span className="v2-kicker">{c.kicker}</span>
          <h2 className="v2-title" style={{ fontSize: "clamp(1.6rem,3.2vw,2.5rem)" }}>
            {c.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base" style={{ color: "var(--v2-gold-bright)" }}>
            {c.subtitle}
          </p>

          <div className="mt-8 hidden overflow-hidden rounded-2xl md:block" style={{ border: "1px solid var(--v2-line)" }}>
            <table className="w-full text-left text-sm">
              <thead>
                <tr style={{ background: "rgba(8,16,30,0.6)" }}>
                  <th className="p-4" />
                  {c.colHeaders.map((h, i) => (
                    <th key={i} className="v2-head p-4 font-semibold" style={{ color: "var(--v2-gold-bright)" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.cells.map((row, ri) => (
                  <tr key={ri} style={{ borderTop: "1px solid var(--v2-line)" }}>
                    <td className="v2-head p-4 font-bold" style={{ color: "var(--v2-cream)" }}>
                      {c.rowLabels[ri]}
                    </td>
                    {row.map((cell, ci) => (
                      <td key={ci} className="p-4" style={{ color: ci === 0 && ri === 0 ? "var(--v2-muted)" : "var(--v2-gold-bright)", fontWeight: ci === 0 && ri === 0 ? 400 : 600 }}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 space-y-4 md:hidden">
            {c.cells.map((row, ri) => (
              <div key={ri} className="v2-card p-5" style={{ background: "var(--v2-surface)" }}>
                <h4 className="v2-head text-lg font-bold" style={{ color: "var(--v2-cream)" }}>
                  {c.rowLabels[ri]}
                </h4>
                <dl className="mt-3 space-y-2 text-sm">
                  {row.map((cell, ci) => (
                    <div key={ci} className="flex justify-between gap-4 pb-2" style={{ borderBottom: ci < 2 ? "1px solid var(--v2-line)" : "none" }}>
                      <dt style={{ color: "var(--v2-muted)" }}>{c.colHeaders[ci]}</dt>
                      <dd className="text-right font-semibold" style={{ color: "var(--v2-gold-bright)" }}>
                        {cell}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-2xl p-5" style={{ border: "1px solid var(--v2-line-strong)", background: "rgba(201,162,75,0.1)" }}>
            <Icon name="check" className="mt-0.5 h-6 w-6 shrink-0" style={{ color: "var(--v2-gold-bright)" }} />
            <div>
              <p className="v2-head font-bold" style={{ color: "var(--v2-cream)" }}>
                {c.bonusTitle}
              </p>
              <p className="mt-1 text-sm" style={{ color: "var(--v2-cream)" }}>
                {c.bonus}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PricesV2() {
  const { t } = useLang();
  return (
    <section className="v2-section">
      <div className="v2-container">
        <SectionHead kicker={t.prices.kicker} title={t.prices.title} sub={t.prices.subtitle} center />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.apartments.types.map((ap, i) => (
            <div key={i} className="reveal v2-card v2-card-hover flex flex-col gap-2 p-6">
              <div className="flex items-center gap-2">
                <span className="v2-head text-2xl font-extrabold" style={{ color: "var(--v2-cream)" }}>
                  {ap.code}
                </span>
                {ap.badge && (
                  <span className="v2-head rounded-full px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wider" style={{ border: "1px solid var(--v2-line-strong)", color: "var(--v2-gold-bright)" }}>
                    {ap.badge}
                  </span>
                )}
              </div>
              <span className="text-xs" style={{ color: "var(--v2-muted)" }}>
                {ap.name}
              </span>
              <span className="v2-head mt-auto pt-3 text-[0.7rem] uppercase tracking-wider" style={{ color: "var(--v2-muted)" }}>
                {t.prices.fromWord}
              </span>
              <span className="v2-head text-xl font-bold" style={{ color: "var(--v2-gold-bright)" }}>
                {ap.priceFrom}
              </span>
            </div>
          ))}
          <div className="reveal v2-card flex flex-col justify-center gap-3 p-6 text-center" style={{ borderStyle: "dashed" }}>
            <p className="text-sm" style={{ color: "var(--v2-cream)" }}>
              {t.contact.lead}
            </p>
            <a href="#contact" className="v2-btn v2-btn-primary !px-5 !py-2.5 !text-sm">
              {t.cta.priceList}
            </a>
          </div>
        </div>
        <p className="reveal mx-auto mt-8 max-w-2xl text-center text-xs" style={{ color: "var(--v2-muted)" }}>
          {t.prices.disclaimer}
        </p>
      </div>
    </section>
  );
}

export function LocationV2() {
  const { t } = useLang();
  return (
    <section id="location" className="v2-section" style={{ background: "var(--v2-surface)" }}>
      <div className="v2-container grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHead kicker={t.location.kicker} title={t.location.title} />
          <p className="reveal mt-5" style={{ color: "var(--v2-muted)" }}>
            {t.location.lead}
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {t.location.features.map((f, i) => (
              <div key={i} className="reveal v2-card flex gap-3 p-5" style={{ background: "var(--v2-surface-2)" }}>
                <span className="v2-icon">
                  <Icon name={locationIcons[i % locationIcons.length]} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="v2-head text-base font-bold" style={{ color: "var(--v2-cream)" }}>
                    {f.title}
                  </h3>
                  <p className="mt-0.5 text-sm" style={{ color: "var(--v2-muted)" }}>
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <a href={CONTACT.mapUrl} target="_blank" rel="noopener noreferrer" className="reveal v2-btn v2-btn-ghost mt-8">
            <Icon name="pin" className="h-5 w-5" style={{ color: "var(--v2-gold-bright)" }} />
            {t.location.mapCta}
          </a>
        </div>
        <div className="reveal v2-card overflow-hidden">
          <iframe
            title={t.location.mapTitle}
            src={CONTACT.mapEmbed}
            className="h-[320px] w-full sm:h-full sm:min-h-[440px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{ border: 0 }}
          />
        </div>
      </div>
    </section>
  );
}
