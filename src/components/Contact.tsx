"use client";

import { useState, type FormEvent } from "react";
import { CONTACT } from "@/lib/content";
import { useLang } from "@/lib/LanguageContext";
import { Icon } from "./Icons";
import { Kicker } from "./ui";

type Status = "idle" | "sending" | "success" | "error";

export function Contact() {
  const { t, lang } = useLang();
  const f = t.contact.form;
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      interest: String(data.get("interest") ?? ""),
      message: String(data.get("message") ?? ""),
      lang,
    };

    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
      form.reset();
    } catch {
      // Fallback: hand the lead off to WhatsApp so it is never lost.
      setStatus("error");
      const text = encodeURIComponent(
        `SES Mansion\nName: ${payload.name}\nPhone: ${payload.phone}\nEmail: ${payload.email}\nInterest: ${payload.interest}\nMessage: ${payload.message}`,
      );
      window.open(`https://wa.me/${CONTACT.whatsappHref}?text=${text}`, "_blank");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-gold/25 bg-navy-900/70 px-4 py-3 text-sm text-cream placeholder:text-muted/70 outline-none transition-colors focus:border-gold";

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-800/50 via-navy-950 to-navy-950" />
        <div className="absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <Kicker>{t.contact.kicker}</Kicker>
            <h2 className="mt-4 font-heading text-3xl font-extrabold uppercase leading-tight tracking-tight text-cream sm:text-4xl lg:text-5xl">
              {t.contact.title}
            </h2>
            <p className="mt-5 max-w-md text-muted">{t.contact.lead}</p>

            <div className="mt-9">
              <p className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-gold-light">
                {t.contact.directTitle}
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href={`https://wa.me/${CONTACT.whatsappHref}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-gold/20 bg-navy-850/60 p-4 transition-all hover:border-gold/60"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold">
                    <Icon name="whatsapp" className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-muted">WhatsApp</span>
                    <span className="font-heading font-semibold text-cream">{CONTACT.phoneDisplay}</span>
                  </span>
                </a>
                <a
                  href={`tel:+${CONTACT.phoneHref}`}
                  className="group flex items-center gap-4 rounded-2xl border border-gold/20 bg-navy-850/60 p-4 transition-all hover:border-gold/60"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold">
                    <Icon name="phone" className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-muted">{t.cta.call}</span>
                    <span className="font-heading font-semibold text-cream">{CONTACT.phoneDisplay}</span>
                  </span>
                </a>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="group flex items-center gap-4 rounded-2xl border border-gold/20 bg-navy-850/60 p-4 transition-all hover:border-gold/60"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold">
                    <Icon name="mail" className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-muted">E-mail</span>
                    <span className="font-heading font-semibold text-cream">{CONTACT.email}</span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-gold/25 bg-navy-850/70 p-6 sm:p-9">
            {status === "success" ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold">
                  <Icon name="check" className="h-8 w-8" />
                </span>
                <p className="mt-5 max-w-sm font-heading text-lg font-semibold text-cream">{f.success}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-muted">
                      {f.name}
                    </label>
                    <input id="name" name="name" required autoComplete="name" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-xs font-medium text-muted">
                      {f.phone}
                    </label>
                    <input id="phone" name="phone" type="tel" required autoComplete="tel" className={inputClass} />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-muted">
                    {f.email}
                  </label>
                  <input id="email" name="email" type="email" autoComplete="email" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="interest" className="mb-1.5 block text-xs font-medium text-muted">
                    {f.interest}
                  </label>
                  <select id="interest" name="interest" defaultValue="" className={inputClass}>
                    <option value="" disabled>
                      —
                    </option>
                    {f.interestOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-navy-900">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-muted">
                    {f.message}
                  </label>
                  <textarea id="message" name="message" rows={3} className={`${inputClass} resize-none`} />
                </div>

                {status === "error" && <p className="text-sm text-gold-light">{f.error}</p>}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 font-bold text-navy-950 transition-all hover:bg-gold-light disabled:opacity-60"
                >
                  {status === "sending" ? f.sending : f.submit}
                  {status !== "sending" && <Icon name="arrowRight" className="h-5 w-5" />}
                </button>
                <p className="text-center text-[0.7rem] leading-relaxed text-muted">{f.consent}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
