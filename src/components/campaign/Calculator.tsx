"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";

const num = (s: string) => {
  const x = parseFloat(s.replace(",", "."));
  return Number.isFinite(x) && x > 0 ? x : 0;
};
const pl = (n: number) => Math.round(n).toLocaleString("pl-PL");

const FIELDS = [
  { k: "h", label: "Ile godzin tygodniowo robisz zadania, które mógłby zrobić ktoś inny?", step: 0.5, max: 80 },
  { k: "r", label: "Ile jest warta Twoja godzina (zł)? Przybliżenie z wynagrodzenia lub zysku", step: 10, max: 5000 },
  { k: "n", label: "Ile osób w tygodniu czeka na Twoją decyzję lub zgodę?", step: 1, max: 200 },
  { k: "w", label: "Ile godzin tygodniowo traci średnio jedna taka osoba na czekanie?", step: 0.5, max: 40 },
  { k: "c", label: "Ile kosztuje godzina takiej osoby (zł)?", step: 5, max: 2000 },
] as const;

export function Calculator() {
  const [v, setV] = useState<Record<string, string>>({ h: "6", r: "150", n: "3", w: "1", c: "60" });
  const W = 46;
  const h = num(v.h), r = num(v.r), n = num(v.n), w = num(v.w), c = num(v.c);
  const own = h * r * W;
  const wait = n * w * c * W;
  const total = own + wait;
  const hrs = h * W + n * w * W;

  return (
    <>
      <form className="cform cp-card" aria-label="Kalkulator kosztu niedelegowania" onSubmit={(e) => e.preventDefault()}>
        {FIELDS.map((f) => (
          <label key={f.k}>
            <span>{f.label}</span>
            <input
              type="number"
              inputMode="decimal"
              min={0}
              max={f.max}
              step={f.step}
              value={v[f.k]}
              onChange={(e) => setV({ ...v, [f.k]: e.target.value })}
            />
          </label>
        ))}
      </form>
      <div className="cp-card cp-result" role="status" aria-live="polite">
        <p className="stage">Orientacyjny koszt w roku</p>
        <h2>{pl(total)} zł</h2>
        <ul className="bullets" style={{ marginTop: 18 }}>
          <li>
            Twój czas na cudze zadania: <strong>{pl(own)} zł</strong> ({pl(h * W)} godz.)
          </li>
          <li>
            Czekanie zespołu na Twoje decyzje: <strong>{pl(wait)} zł</strong> ({pl(n * w * W)} godz.)
          </li>
          <li>
            Razem: <strong>{pl(hrs)} godz.</strong>, czyli około {pl(hrs / 8)} dni roboczych w roku
          </li>
        </ul>
        <p style={{ marginTop: 18 }}>
          Miesięcznie to około <strong>{pl(total / 12)} zł</strong>. Nie musisz oddać wszystkiego. Wystarczy, że odzyskasz część z tych godzin i zamienisz je na pracę, której nikt inny za Ciebie nie zrobi.
        </p>
      </div>
      <p className="muted" style={{ fontSize: "0.9rem" }}>
        To szacunek do refleksji, a nie rachunek księgowy. Rok liczony jako 46 tygodni pracy. Nic z tego, co wpiszesz, nie jest wysyłane.
      </p>
      <div className="cta-row" style={{ marginTop: 24 }}>
        <Link
          href={{ pathname: "/wyzwanie", query: { utm_source: "kalkulator", utm_medium: "wynik", utm_campaign: "wyzwanie-grudzien" } }}
          className="btn btn--accent"
        >
          Zapisuję się na darmowe wyzwanie
        </Link>
      </div>
    </>
  );
}
