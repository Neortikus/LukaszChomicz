"use client";

import { useEffect, useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { Link } from "@/i18n/navigation";

type Props = { source: "wyzwanie" | "warsztat"; button: string; done: "/wyzwanie/dziekuje" | "/warsztat/dziekuje" };

const UTM = ["utm_source", "utm_medium", "utm_campaign", "profil"] as const;

export function SignupForm({ source, button, done }: Props) {
  const router = useRouter();
  const [tracking, setTracking] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const t: Record<string, string> = {};
    for (const k of UTM) {
      const v = q.get(k);
      if (v) t[k] = v.slice(0, 80);
    }
    setTracking(t);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const f = e.currentTarget;
    const d = new FormData(f);
    const name = String(d.get("name") ?? "").trim();
    const email = String(d.get("email") ?? "").trim();
    if (!name) return setError("Podaj imię.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return setError("Podaj poprawny adres email.");
    if (!d.get("consent_service")) return setError("Zaznacz zgodę na przesłanie materiałów.");
    setBusy(true);
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          source,
          team: d.get("team") ?? "",
          pain: d.get("pain") ?? "",
          website: d.get("website") ?? "",
          consent_service: true,
          consent_marketing: d.get("consent_marketing") === "tak",
          ...tracking,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      router.push(done);
    } catch {
      setBusy(false);
      setError("Nie udało się zapisać. Spróbuj za chwilę albo napisz na biuro@lukaszchomicz.pl.");
    }
  }

  return (
    <form className="cform" onSubmit={onSubmit} noValidate>
      <input name="website" className="cform__trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="cform__row">
        <label>
          <span>Imię</span>
          <input name="name" autoComplete="given-name" required />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <label>
        <span>Ile osób jest w Twoim zespole?</span>
        <select name="team" defaultValue="">
          <option value="">Wybierz</option>
          <option>1-4</option>
          <option>5-10</option>
          <option>11-20</option>
          <option>21-50</option>
          <option>50+</option>
        </select>
      </label>
      <label>
        <span>Co zabiera Ci najwięcej czasu jako liderowi? (opcjonalnie)</span>
        <textarea name="pain" rows={3} />
      </label>
      <label className="cform__consent">
        <input type="checkbox" name="consent_service" value="tak" required />
        <span>
          Wyrażam zgodę na przesyłanie materiałów na podany adres email. Administratorem danych jest Linkaris Sp. z o.o.{" "}
          <Link href="/polityka-prywatnosci">Polityka prywatności</Link>.
        </span>
      </label>
      <label className="cform__consent">
        <input type="checkbox" name="consent_marketing" value="tak" />
        <span>Chcę dostawać informacje o warsztatach i mentoringu Linkaris (zgoda dobrowolna, wycofasz ją w każdej chwili).</span>
      </label>
      <div className="cta-row">
        <button type="submit" className="btn btn--accent" disabled={busy}>
          {busy ? "Wysyłam..." : button}
        </button>
      </div>
      {error && (
        <p className="cform__error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
