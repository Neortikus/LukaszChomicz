import type { Offer } from "@/lib/offer-types";
import { site } from "@/content/site";

export function OfferView({ offer: o }: { offer: Offer }) {
  const nav = [
    { id: "uslyszalem", label: "Co usłyszałem" },
    ...(o.answers?.length ? [{ id: "odpowiedzi", label: "Odpowiedzi" }] : []),
    { id: "plan", label: "Plan" },
    { id: "inwestycja", label: "Inwestycja" },
  ];

  return (
    <>
      <header className="of-bar">
        <div className="of-wrap of-bar-in">
          <span className="of-brand">Łukasz Chomicz</span>
          <nav aria-label="Sekcje oferty" className="of-nav">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
          </nav>
          <a className="of-btn of-btn-sm" href="#krok">
            Następny krok
          </a>
        </div>
      </header>

      <main id="top">
        <section className="of-hero">
          <div className="of-wrap of-hero-grid">
            <div>
              <p className="of-kicker">
                Przygotowane dla: {o.client}
                {o.role ? `, ${o.role}` : ""} · po rozmowie {o.meeting}
              </p>
              <h1>{o.headline}</h1>
              <div className="of-lede">
                {o.intro.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="of-actions">
                <a className="of-btn" href="#plan">
                  Plan współpracy
                </a>
                <a className="of-btn of-btn-ghost" href="#inwestycja">
                  Inwestycja
                </a>
              </div>
            </div>
            <figure className="of-hero-photo">
              <img src="/images/portret3.webp" alt="Łukasz Chomicz" />
            </figure>
          </div>
          {o.stats?.length ? (
            <div className="of-wrap">
              <dl className="of-stats">
                {o.stats.map((s) => (
                  <div key={s.label}>
                    <dt>{s.value}</dt>
                    <dd>{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </section>

        <section id="uslyszalem" className="of-sec">
          <div className="of-wrap">
            <h2>Co usłyszałem na naszej rozmowie</h2>
            {o.heard.intro && <p className="of-sub">{o.heard.intro}</p>}
            <ol className="of-cards">
              {o.heard.points.map((p, i) => (
                <li key={p.title}>
                  <span className="of-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ol>
            {o.heard.quote && (
              <blockquote className="of-quote">
                <p>„{o.heard.quote}”</p>
                <cite>{o.client.split(" ")[0]}, na naszej rozmowie</cite>
              </blockquote>
            )}
            {o.heard.goals?.length ? (
              <div className="of-goals">
                <h3>Po czym poznamy, że było warto</h3>
                <ul>
                  {o.heard.goals.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>

        {o.answers?.length ? (
          <section id="odpowiedzi" className="of-sec of-sec-alt">
            <div className="of-wrap">
              <h2>Odpowiedzi na Twoje pytania</h2>
              <p className="of-sub">W tej kolejności, w jakiej padły na rozmowie.</p>
              <div className="of-faq">
                {o.answers.map((a, i) => (
                  <details key={a.q} open={i === 0}>
                    <summary>{a.q}</summary>
                    {a.a.map((p, j) => (
                      <p key={j}>{p}</p>
                    ))}
                  </details>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section id="plan" className="of-sec">
          <div className="of-wrap">
            <h2>Plan: {o.program}</h2>
            {o.plan.intro && <p className="of-sub">{o.plan.intro}</p>}
            <ol className="of-timeline">
              {o.plan.phases.map((p) => (
                <li key={p.title}>
                  <span className="of-when">{p.when}</span>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ol>
            {o.plan.tools?.length ? (
              <ul className="of-tags" aria-label="Narzędzia">
                {o.plan.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>

        <section id="inwestycja" className="of-sec of-sec-dark">
          <div className="of-wrap">
            <h2>Inwestycja</h2>
            {o.investment.intro && <p className="of-sub">{o.investment.intro}</p>}
            <div className="of-prices">
              {o.investment.options.map((x) => (
                <article key={x.name} className={x.featured ? "of-price is-featured" : "of-price"}>
                  <h3>{x.name}</h3>
                  <p className="of-amount">{x.price}</p>
                  {x.note && <p className="of-note">{x.note}</p>}
                  <ul>
                    {x.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            {o.investment.terms?.length ? (
              <ul className="of-terms">
                {o.investment.terms.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            ) : null}
            {o.validUntil && <p className="of-valid">Oferta aktualna do {o.validUntil}.</p>}
          </div>
        </section>

        <section id="krok" className="of-sec">
          <div className="of-wrap of-next">
            <div>
              <h2>Następny krok</h2>
              <p className="of-sub">{o.next.intro}</p>
              <ol className="of-steps">
                {o.next.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>
            <div className="of-contact">
              <a className="of-btn" href={site.calendly} target="_blank" rel="noopener noreferrer">
                Umów rozmowę w kalendarzu
              </a>
              <a className="of-link" href={site.phoneHref}>
                {site.phone}
              </a>
              <a className="of-link" href={`mailto:${site.email}?subject=${encodeURIComponent(`Oferta ${o.program}`)}`}>
                {site.email}
              </a>
              {o.recording && (
                <a className="of-link" href={o.recording.url} target="_blank" rel="noopener noreferrer">
                  {o.recording.label}
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="of-foot">
        <div className="of-wrap">
          <p>
            Tę stronę przygotowałem tylko dla Ciebie i nie jest dostępna publicznie. Jeśli chcesz ją komuś pokazać, przekaż link razem z PIN-em.
          </p>
          <p>
            {site.company} · {site.email}
          </p>
        </div>
      </footer>
    </>
  );
}
