import { NextResponse } from "next/server";
import { parseContact, type ContactInput } from "@/lib/contact";

export const runtime = "nodejs";

// Basic per-IP limit. Resets when the server instance restarts, which is fine for a low-traffic form.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const HTML_ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function escapeHtml(text: string) {
  return text.replace(/[&<>"']/g, (c) => HTML_ESCAPES[c] ?? c);
}

function buildEmail(d: ContactInput) {
  const rows: [string, string | undefined][] = [
    ["Name", d.name],
    ["Email", d.email],
    ["Inquiry type", d.inquiryType],
    ["Organization", d.organization],
    ["Website", d.website],
    ["Estimated budget", d.budget],
    ["Expected timeline", d.timeline],
  ];
  const filled = rows.filter(([, v]) => v);
  const text = `${filled.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${d.message}`;
  const html = `<table cellpadding="6">${filled
    .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v!)}</td></tr>`)
    .join("")}</table><p><strong>Message</strong></p><p style="white-space:pre-wrap">${escapeHtml(d.message)}</p>`;
  return { text, html };
}

export async function POST(request: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success so bots learn nothing.
  if (typeof raw.company_url === "string" && raw.company_url.trim()) {
    return NextResponse.json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const { data, errors } = parseContact(raw);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: "validation", errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "fwxplus@gmail.com";
  const from = process.env.CONTACT_FROM_EMAIL || "FWXplus Website <onboarding@resend.dev>";
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set.");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const { text, html } = buildEmail(data);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `New inquiry: ${data.inquiryType} from ${data.name}`,
        text,
        html,
      }),
    });
    if (!res.ok) {
      console.error("Contact form: Resend returned", res.status, await res.text());
      return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("Contact form: request to Resend failed", err);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
