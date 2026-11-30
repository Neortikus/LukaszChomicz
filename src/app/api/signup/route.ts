import { NextResponse } from "next/server";

/**
 * Zapis na wyzwanie / listę warsztatu.
 *
 * Konfiguracja w Vercelu (Environment Variables):
 *  - SIGNUP_WEBHOOK_URL  adres webhooka (Make, n8n, narzędzie do maili). Dostaje JSON z danymi zapisu.
 *  - SIGNUP_WEBHOOK_TOKEN (opcjonalnie) wysyłany jako nagłówek Authorization: Bearer ...
 * Bez SIGNUP_WEBHOOK_URL zapis trafia mailem na biuro@ przez Web3Forms (ten sam klucz co formularz kontaktowy).
 * Klucze nigdy nie trafiają do przeglądarki ani do repozytorium.
 */

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "050a406a-c086-463f-b4f9-375041070cc8";
const TEAM = new Set(["", "1-4", "5-10", "11-20", "21-50", "50+"]);
const SOURCES = new Set(["wyzwanie", "warsztat"]);

// Prosty limit zapytań na instancję (ochrona przed nadużyciem; to nie jest zabezpieczenie absolutne).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 8;
}

const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "json" }, { status: 400 });
  }

  // Pułapka na boty: pole ukryte przed ludźmi. Udajemy sukces.
  if (clip(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clip(body.name, 80);
  const email = clip(body.email, 160).toLowerCase();
  const source = clip(body.source, 20) || "wyzwanie";
  const team = clip(body.team, 10);
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 422 });
  }
  if (body.consent_service !== true || !SOURCES.has(source) || !TEAM.has(team)) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 422 });
  }

  const record = {
    name,
    email,
    source,
    team,
    pain: clip(body.pain, 1000),
    consent_service: true,
    consent_marketing: body.consent_marketing === true,
    consent_at: new Date().toISOString(),
    utm_source: clip(body.utm_source, 80),
    utm_medium: clip(body.utm_medium, 80),
    utm_campaign: clip(body.utm_campaign, 80),
    profil: clip(body.profil, 40),
  };

  try {
    const hook = process.env.SIGNUP_WEBHOOK_URL;
    if (hook) {
      const token = process.env.SIGNUP_WEBHOOK_TOKEN;
      const res = await fetch(hook, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify(record),
      });
      if (!res.ok) throw new Error(`webhook ${res.status}`);
    } else {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Zapis (${source}): ${name}`,
          from_name: "lukaszchomicz.pl",
          replyto: email,
          ...record,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!json.success) throw new Error("web3forms");
    }
  } catch {
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
