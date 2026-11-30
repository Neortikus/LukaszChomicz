"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";

const SCALE: [string, number][] = [["Prawie nigdy", 1], ["Rzadko", 2], ["Często", 3], ["Prawie zawsze", 4]];

type Key = "bohater" | "straznik" | "strazak" | "standard" | "dostepny";

const Q: [Key, string][] = [
  ["bohater", "Kiedy zadanie można zrobić szybciej samemu niż wytłumaczyć, robię je sam."],
  ["bohater", "Kończę za zespół rzeczy, które ktoś zaczął, ale nie dowiózł do końca."],
  ["bohater", "Trudno mi przyjąć wynik, który jest dobry, ale inny niż zrobiłbym ja."],
  ["straznik", "Zatwierdzam rzeczy, które mógłby zatwierdzić ktoś inny."],
  ["straznik", "Chcę zobaczyć każdy ważny dokument lub decyzję, zanim pójdzie dalej."],
  ["straznik", "Zespół pyta mnie o zgodę w sprawach, o których nie musiałbym wiedzieć."],
  ["strazak", "Dzień zaczynam od planu, a kończę na gaszeniu pożarów."],
  ["strazak", "Zadania ważne, ale niepilne regularnie przesuwam na później."],
  ["strazak", "Wracam do domu z poczuciem, że cały dzień tylko reagowałem."],
  ["standard", "Oddaję zadania w ogólnym opisie, bez jasnego wyniku i miary."],
  ["standard", "Zdarza się, że oddane zadanie wraca do mnie do poprawy."],
  ["standard", "Ludzie w zespole różnie rozumieją, co znaczy dobrze wykonane zadanie."],
  ["dostepny", "Odpowiadam na telefony i wiadomości zespołu w każdej chwili."],
  ["dostepny", "W tygodniu nie mam ani jednego bloku 90 minut bez przerwy."],
  ["dostepny", "Kiedy mnie nie ma, ważne sprawy czekają na mój powrót."],
];

const P: Record<Key, { n: string; d: string; s: string; day: string }> = {
  bohater: { n: "Bohater", d: "Bierzesz na siebie zadania, bo zrobisz je szybciej i po swojemu. Zespół uczy się, że w trudnej sprawie wystarczy poczekać na Ciebie.", s: "Wybierz jedno zadanie z tego tygodnia, które zrobisz wolniej, ale oddasz komuś razem z opisem dobrego wyniku.", day: "Dzień 2: jeden proces do oddania i karta standardu." },
  straznik: { n: "Strażnik", d: "Większość spraw przechodzi przez Twoje biurko, bo chcesz mieć kontrolę. Zespół czeka na zgodę, a Ty tracisz czas na rzeczy, które ktoś inny mógłby zamknąć.", s: "Zapisz 10 decyzji z ostatniego tygodnia i zaznacz te, które mógł podjąć ktoś inny. Dla jednej z nich ustal granicę uprawnień.", day: "Dzień 1: mapa 10 decyzji i wybór dwóch do przekazania." },
  strazak: { n: "Strażak", d: "Dzień wypełniają pilne sprawy, a ważne czekają. Brakuje Ci rytmu, w którym myślisz o kierunku, a nie tylko o bieżącym ogniu.", s: "Zablokuj w kalendarzu jeden blok 90 minut na następny tydzień i wpisz, co dokładnie w nim zrobisz.", day: "Dzień 3: trzy bloki skupienia i zasady zastępstwa." },
  standard: { n: "Niewidzialny standard", d: "Oddajesz zadania, ale bez jasnego wyniku i miary, więc część wraca do Ciebie. Problemem nie jest zespół, tylko to, że dobry wynik nie jest nazwany.", s: "Dla jednego powtarzalnego zadania napisz jedno zdanie: jak wygląda dobry wynik i po czym go poznasz.", day: "Dzień 2: karta standardu i trzy pytania przy przejęciu zadania." },
  dostepny: { n: "Zawsze dostępny", d: "Jesteś pod telefonem dla każdego i w każdej sprawie. Zespół ma w Tobie szybką odpowiedź, a Ty nie masz czasu na pracę, której nikt za Ciebie nie zrobi.", s: "Ustal jedną godzinę w tygodniu bez telefonów i wskaż osobę, która Cię w tym czasie zastępuje.", day: "Dzień 3: chroniony czas, sygnał dla zespołu, zastępstwo." },
};

const ORDER: Key[] = ["bohater", "straznik", "strazak", "standard", "dostepny"];

type Result = { idx: number; lvl: string; top: Key; second: Key; close: boolean };

export function Quiz() {
  const [started, setStarted] = useState(false);
  const [ans, setAns] = useState<Record<number, number>>({});
  const [missing, setMissing] = useState<number[]>([]);
  const [res, setRes] = useState<Result | null>(null);

  function top() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const miss = Q.map((_, i) => i).filter((i) => !ans[i]);
    if (miss.length) return setMissing(miss.map((i) => i + 1));
    const sums: Record<Key, number> = { bohater: 0, straznik: 0, strazak: 0, standard: 0, dostepny: 0 };
    let total = 0;
    Q.forEach((q, i) => {
      sums[q[0]] += ans[i];
      total += ans[i];
    });
    const idx = Math.round(((total - 15) / 45) * 100);
    const lvl = idx < 34 ? "niski" : idx < 67 ? "umiarkowany" : "wysoki";
    let t = ORDER[0];
    ORDER.forEach((k) => {
      if (sums[k] > sums[t]) t = k;
    });
    const second = ORDER.filter((k) => k !== t).sort((a, b) => sums[b] - sums[a])[0];
    setRes({ idx, lvl, top: t, second, close: sums[second] >= sums[t] - 1 });
    top();
  }

  if (res) {
    const p = P[res.top];
    return (
      <div className="cp-card" role="status" aria-live="polite">
        <p className="stage">Twój wynik</p>
        <h2>
          Wskaźnik wąskiego gardła: {res.idx}/100 ({res.lvl})
        </h2>
        <p style={{ marginTop: 14 }}>
          Profil wiodący: <strong>{p.n}</strong>. {p.d}
        </p>
        {res.close && (
          <p className="muted" style={{ marginTop: 14 }}>
            Blisko drugi profil: <strong>{P[res.second].n}</strong>. {P[res.second].d}
          </p>
        )}
        <h3 style={{ marginTop: 28 }}>Pierwszy krok na 15 minut</h3>
        <p style={{ marginTop: 8 }}>{p.s}</p>
        <h3 style={{ marginTop: 28 }}>Gdzie to przećwiczysz</h3>
        <p style={{ marginTop: 8 }}>W darmowym wyzwaniu 14-16.12. {p.day}</p>
        <div className="cta-row" style={{ marginTop: 28 }}>
          <Link
            href={{ pathname: "/wyzwanie", query: { utm_source: "test", utm_medium: "wynik", utm_campaign: "wyzwanie-grudzien", profil: res.top } }}
            className="btn btn--accent"
          >
            Zapisuję się na wyzwanie
          </Link>
        </div>
        <p className="muted" style={{ marginTop: 20, fontSize: "0.9rem" }}>
          Wynik jest orientacyjny i opiera się wyłącznie na Twoich odpowiedziach. Nie zastępuje rozmowy ani oceny psychologicznej. Odpowiedzi nie są nigdzie wysyłane.
        </p>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="cp-card">
        <p>
          Odpowiadaj tak, jak jest w ostatnich czterech tygodniach, a nie tak, jak chciałbyś, żeby było. Nie ma dobrych i złych odpowiedzi. To narzędzie do refleksji, nie badanie psychologiczne. Odpowiedzi zostają w Twojej przeglądarce, nic nie jest wysyłane.
        </p>
        <div className="cta-row" style={{ marginTop: 22 }}>
          <button type="button" className="btn btn--accent" onClick={() => { setStarted(true); top(); }}>
            Zaczynam test
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate aria-label="Test Wąskiego Gardła Lidera" className="cp-quiz">
      {Q.map((q, i) => (
        <fieldset key={i} className={`cp-card${missing.includes(i + 1) ? " is-missing" : ""}`}>
          <legend>
            Pytanie {i + 1} z {Q.length}
          </legend>
          <p className="cp-q">{q[1]}</p>
          <div className="cp-scale">
            {SCALE.map(([label, v]) => (
              <label key={v}>
                <input
                  type="radio"
                  name={`q${i}`}
                  value={v}
                  checked={ans[i] === v}
                  onChange={() => {
                    setAns({ ...ans, [i]: v });
                    setMissing((m) => m.filter((x) => x !== i + 1));
                  }}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      {missing.length > 0 && (
        <p className="cform__error" role="alert">
          Odpowiedz na wszystkie pytania. Brakuje: {missing.join(", ")}.
        </p>
      )}
      <div className="cta-row">
        <button type="submit" className="btn btn--accent">
          Pokaż wynik
        </button>
      </div>
    </form>
  );
}
