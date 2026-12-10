import { createDecipheriv, createHash, scryptSync } from "node:crypto";
import type { Offer } from "./offer-types";
import blobs from "@/content/offers/blobs.json";

/**
 * Prywatne oferty. Każda jest zaszyfrowana AES-256-GCM kluczem wyprowadzonym (scrypt)
 * z kodu w linku i PIN-u. Plik w repo jest nazwany skrótem kodu, więc z samego repo
 * nie da się odczytać ani linku, ani treści. Ten moduł działa tylko po stronie serwera.
 * Ten sam algorytm jest w scripts/offer.mjs - zmieniaj oba miejsca razem.
 */

type Blob = { salt: string; iv: string; tag: string; data: string };
const store = blobs as Record<string, Blob>;

const SCRYPT = { N: 1 << 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const DUMMY_SALT = Buffer.alloc(16, 7);

export const CODE_RE = /^[a-z0-9]{10,32}$/;
export const PIN_RE = /^\d{4}$/;

export function offerId(code: string) {
  return createHash("sha256").update(`lc-offer:${code}`).digest("hex").slice(0, 32);
}

export function openOffer(code: string, pin: string): Offer | null {
  if (!CODE_RE.test(code) || !PIN_RE.test(pin)) return null;
  const blob = Object.prototype.hasOwnProperty.call(store, offerId(code)) ? store[offerId(code)] : null;
  // Liczymy klucz także dla nieistniejącego kodu, żeby czas odpowiedzi nie zdradzał, czy link istnieje.
  const key = scryptSync(`${code}:${pin}`, blob ? Buffer.from(blob.salt, "base64") : DUMMY_SALT, 32, SCRYPT);
  if (!blob) return null;
  try {
    const decipher = createDecipheriv("aes-256-gcm", key, Buffer.from(blob.iv, "base64"));
    decipher.setAuthTag(Buffer.from(blob.tag, "base64"));
    const json = Buffer.concat([decipher.update(Buffer.from(blob.data, "base64")), decipher.final()]).toString("utf8");
    return JSON.parse(json) as Offer;
  } catch {
    return null;
  }
}

export const cookieName = "lc_oferta";
