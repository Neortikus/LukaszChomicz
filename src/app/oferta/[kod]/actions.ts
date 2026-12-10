"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { CODE_RE, PIN_RE, cookieName, openOffer } from "@/lib/offers";

export type UnlockState = { error?: string };

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function unlock(code: string, _prev: UnlockState, form: FormData): Promise<UnlockState> {
  const pin = String(form.get("pin") ?? "").replace(/\D/g, "");
  if (!CODE_RE.test(code) || !PIN_RE.test(pin) || !openOffer(code, pin)) {
    // Spowalnia zgadywanie PIN-u.
    await wait(1500);
    return { error: "Ten PIN nie pasuje. Wpisz dzień i miesiąc naszego spotkania, np. 0312." };
  }
  const jar = await cookies();
  jar.set(cookieName, pin, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: `/oferta/${code}`,
    maxAge: 60 * 60 * 24 * 60,
  });
  redirect(`/oferta/${code}`);
}
