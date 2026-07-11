"use client";

import { useState, type FormEvent } from "react";
import { CONTACT } from "@/lib/content";
import { useLang } from "@/lib/LanguageContext";
import { Icon } from "@/components/Icons";

type Status = "idle" | "sending" | "success" | "error";

export function ContactV2() {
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
      setStatus("error");
      const text = encodeURIComponent(
        `SES Mansion\nName: ${payload.name}\nPhone: ${payload.phone}\nEmail: ${payload.email}\nInterest: ${payload.interest}\nMessage: ${payload.message}`,
      );
      window.open(`https://wa.me/${CONTACT.whatsappHref}?text=${text}`, "_blank");
    }
  }

  const contacts = [
    { icon: "whatsapp", label: "WhatsApp", value: CONTACT.phoneDisplay, href: `https://wa.me/${CONTACT.whatsappHref}` },
    { icon: "phone", label: t.cta.call, value: CONTACT.phoneDisplay, href: `tel:+${CONTACT.phoneHref}` },
    { icon: "mail", label: "E-mail", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  ];

  return (
    <section id="contact" className="v2-section" style={{ background: "var(--v2-surface)" }}>
      <div className="v2-container grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <span className="v2-kicker">{t.contact.kicker}</span>
          <h2 className="v2-title">{t.contact.title}</h2>
          <p className="mt-5 max-w-md" style={{ color: "var(--v2-muted)" }}>
            {t.contact.lead}
          </p>

          <div className="mt-9">
            <p className="v2-head mb-4 text-sm font-semibold uppercase tracking-wider" style={{ color: "var(--v2-gold-bright)" }}>
              {t.contact.directTitle}
            </p>
            <div className="flex flex-col gap-3">
              {contacts.map((c) => (
                <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="v2-card v2-card-hover flex items-center gap-4 p-4" style={{ background: "var(--v2-surface-2)" }}>
                  <span className="v2-icon">
                    <Icon name={c.icon} className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider" style={{ color: "var(--v2-muted)" }}>{c.label}</span>
                    <span className="v2-head font-semibold" style={{ color: "var(--v2-cream)" }}>{c.value}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="v2-card p-6 sm:p-9" style={{ background: "var(--v2-surface-2)" }}>
          {status === "success" ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <span className="v2-icon" style={{ width: "4rem", height: "4rem" }}>
                <Icon name="check" className="h-8 w-8" />
              </span>
              <p className="v2-head mt-5 max-w-sm text-lg font-semibold" style={{ color: "var(--v2-cream)" }}>
                {f.success}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="v2-name" className="mb-1.5 block text-xs font-medium" style={{ color: "var(--v2-muted)" }}>{f.name}</label>
                  <input id="v2-name" name="name" required autoComplete="name" className="v2-input" />
                </div>
                <div>
                  <label htmlFor="v2-phone" className="mb-1.5 block text-xs font-medium" style={{ color: "var(--v2-muted)" }}>{f.phone}</label>
                  <input id="v2-phone" name="phone" type="tel" required autoComplete="tel" className="v2-input" />
                </div>
              </div>
              <div>
                <label htmlFor="v2-email" className="mb-1.5 block text-xs font-medium" style={{ color: "var(--v2-muted)" }}>{f.email}</label>
                <input id="v2-email" name="email" type="email" autoComplete="email" className="v2-input" />
              </div>
              <div>
                <label htmlFor="v2-interest" className="mb-1.5 block text-xs font-medium" style={{ color: "var(--v2-muted)" }}>{f.interest}</label>
                <select id="v2-interest" name="interest" defaultValue="" className="v2-input">
                  <option value="" disabled>—</option>
                  {f.interestOptions.map((opt) => (
                    <option key={opt} value={opt} style={{ background: "var(--v2-surface)" }}>{opt}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="v2-message" className="mb-1.5 block text-xs font-medium" style={{ color: "var(--v2-muted)" }}>{f.message}</label>
                <textarea id="v2-message" name="message" rows={3} className="v2-input resize-none" />
              </div>
              {status === "error" && <p className="text-sm" style={{ color: "var(--v2-gold-bright)" }}>{f.error}</p>}
              <button type="submit" disabled={status === "sending"} className="v2-btn v2-btn-primary w-full" style={{ opacity: status === "sending" ? 0.6 : 1 }}>
                {status === "sending" ? f.sending : f.submit}
                {status !== "sending" && <Icon name="arrowRight" className="h-5 w-5" />}
              </button>
              <p className="text-center text-[0.7rem] leading-relaxed" style={{ color: "var(--v2-muted)" }}>{f.consent}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
