#!/usr/bin/env node
/**
 * Prywatne oferty po spotkaniach (strona /oferta/<kod>, wejście po PIN-ie).
 *
 *   node scripts/offer.mjs seal offers-private/anna-kowalska.json
 *       Szyfruje ofertę i zapisuje ją w src/content/offers/blobs.json.
 *       Przy pierwszym razie losuje kod linku i dopisuje go do pliku źródłowego,
 *       więc kolejne poprawki tej samej oferty zachowują ten sam link.
 *   node scripts/offer.mjs open <kod> <pin>
 *       Odszyfrowuje ofertę z repo i wypisuje JSON (do poprawek, gdy źródło zginęło).
 *   node scripts/offer.mjs remove <kod>
 *       Usuwa ofertę z repo. Link przestaje działać po wdrożeniu.
 *
 * Plik źródłowy: { "pin": "1012", "code"?: "...", "offer": { ...typ Offer z src/lib/offer-types.ts } }
 * Folder offers-private/ jest w .gitignore. Nigdy nie commituj źródeł ofert.
 */
import { createCipheriv, createDecipheriv, createHash, randomBytes, scryptSync } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const STORE = resolve(root, "src/content/offers/blobs.json");
const SCRYPT = { N: 1 << 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const SITE = "https://lukaszchomicz.pl";

const id = (code) => createHash("sha256").update(`lc-offer:${code}`).digest("hex").slice(0, 32);
const load = () => JSON.parse(readFileSync(STORE, "utf8"));
const save = (s) => writeFileSync(STORE, JSON.stringify(s, null, 2) + "\n");

function newCode() {
  // 14 znaków z alfabetu bez mylących liter, ok. 70 bitów losowości.
  const abc = "abcdefghjkmnpqrstuvwxyz23456789";
  const bytes = randomBytes(14);
  return Array.from(bytes, (b) => abc[b % abc.length]).join("");
}

function seal(file) {
  const src = JSON.parse(readFileSync(file, "utf8"));
  if (!/^\d{4}$/.test(String(src.pin))) throw new Error("pin musi mieć 4 cyfry, np. 1012 (dzień i miesiąc spotkania)");
  if (!src.offer?.client || !src.offer?.headline) throw new Error("brak offer.client albo offer.headline");
  const code = src.code || newCode();
  const salt = randomBytes(16);
  const iv = randomBytes(12);
  const key = scryptSync(`${code}:${src.pin}`, salt, 32, SCRYPT);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const data = Buffer.concat([cipher.update(JSON.stringify(src.offer), "utf8"), cipher.final()]);
  const store = load();
  store[id(code)] = {
    salt: salt.toString("base64"),
    iv: iv.toString("base64"),
    tag: cipher.getAuthTag().toString("base64"),
    data: data.toString("base64"),
  };
  save(store);
  if (!src.code) writeFileSync(file, JSON.stringify({ code, ...src }, null, 2) + "\n");
  console.log(`Link: ${SITE}/oferta/${code}\nPIN:  ${src.pin}`);
}

function open(code, pin) {
  const blob = load()[id(code)];
  if (!blob) throw new Error("nie ma oferty o tym kodzie");
  const key = scryptSync(`${code}:${pin}`, Buffer.from(blob.salt, "base64"), 32, SCRYPT);
  const d = createDecipheriv("aes-256-gcm", key, Buffer.from(blob.iv, "base64"));
  d.setAuthTag(Buffer.from(blob.tag, "base64"));
  const json = Buffer.concat([d.update(Buffer.from(blob.data, "base64")), d.final()]).toString("utf8");
  console.log(JSON.stringify({ code, pin, offer: JSON.parse(json) }, null, 2));
}

function remove(code) {
  const store = load();
  if (!store[id(code)]) throw new Error("nie ma oferty o tym kodzie");
  delete store[id(code)];
  save(store);
  console.log("Usunięto.");
}

const [cmd, a, b] = process.argv.slice(2);
try {
  if (cmd === "seal" && a) seal(a);
  else if (cmd === "open" && a && b) open(a, b);
  else if (cmd === "remove" && a) remove(a);
  else console.log("Użycie: seal <plik.json> | open <kod> <pin> | remove <kod>");
} catch (e) {
  console.error("Błąd:", e.message);
  process.exit(1);
}
