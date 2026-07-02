import { NextResponse } from "next/server";

export const runtime = "nodejs";

type LeadPayload = {
  name?: string;
  phone?: string;
  email?: string;
  interest?: string;
  message?: string;
  lang?: string;
};

/**
 * Receives lead submissions from the contact form.
 *
 * By default it validates the payload and logs it (visible in the Vercel
 * function logs). To deliver leads by email/Telegram/CRM, forward `lead`
 * to your provider here — e.g. set a LEAD_WEBHOOK_URL env var and POST to it.
 */
export async function POST(request: Request) {
  let body: LeadPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const name = body.name?.trim();
  const phone = body.phone?.trim();

  if (!name || !phone) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 422 });
  }

  const lead = {
    name,
    phone,
    email: body.email?.trim() ?? "",
    interest: body.interest?.trim() ?? "",
    message: body.message?.trim() ?? "",
    lang: body.lang ?? "",
    receivedAt: new Date().toISOString(),
  };

  console.log("[SES Mansion] New lead:", JSON.stringify(lead));

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
    } catch (err) {
      console.error("[SES Mansion] Failed to forward lead to webhook:", err);
    }
  }

  return NextResponse.json({ ok: true });
}
