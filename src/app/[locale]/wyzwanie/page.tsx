import { Bullets, PageHead } from "@/components/Blocks";
import { SignupForm } from "@/components/campaign/SignupForm";
import { Link } from "@/i18n/navigation";
import { loadPage, pageMetadata, type PageProps } from "@/lib/page";

export async function generateMetadata({ params }: PageProps) {
  const base = await pageMetadata(params, "/wyzwanie", () => ({
    title: "Przestań być wąskim gardłem. Darmowe wyzwanie dla liderów",
    description: "Darmowe 3-dniowe wyzwanie dla liderów, 14-16 grudnia: 10 minut nagrania i jedno zadanie dziennie. Bez nowych narzędzi.",
  }));
  const { locale } = await params;
  return locale === "pl" ? base : { ...base, robots: { index: false, follow: true } };
}

export default async function Wyzwanie({ params }: PageProps) {
  await loadPage(params);
  return (
    <>
      <PageHead
        title="Przestań być wąskim gardłem"
        lede="Darmowe wyzwanie dla liderów, 14-16 grudnia. Dziennie 10 minut nagrania i jedno zadanie na 15 minut. Bez nowych narzędzi."
      >
        <a href="#zapis" className="btn btn--accent">
          Zapisuję się
        </a>
      </PageHead>

      <section className="section section--tight">
        <div className="wrap split">
          <h2>Dla kogo</h2>
          <div className="stack">
            <p>
              Jeśli zespół często czeka na Twoją decyzję, a Ty kończysz dzień z listą rzeczy, które szybciej zrobisz sam, to wyzwanie jest dla Ciebie. Przez trzy dni sprawdzisz, gdzie naprawdę tracisz czas i co możesz oddać już w tym tygodniu.
            </p>
            <p className="muted">
              Nie jest dla osób, które szukają gotowych szablonów bez własnej pracy, ani dla tych, którzy nie mają nikogo, komu mogliby coś oddać.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--lavender">
        <div className="wrap">
          <h2>Co robisz w kolejne dni</h2>
          <ol className="cp-days" style={{ marginTop: 28 }}>
            <li>
              <strong>Dzień 1, poniedziałek 14.12</strong>
              Spisujesz 10 decyzji tygodnia i sprawdzasz, które naprawdę wymagają Ciebie.
            </li>
            <li>
              <strong>Dzień 2, wtorek 15.12</strong>
              Wybierasz jeden proces do oddania i spisujesz jego standard.
            </li>
            <li>
              <strong>Dzień 3, środa 16.12</strong>
              Ustawiasz trzy bloki skupienia w tygodniu. Wieczorem o 20:00 spotkanie na żywo z pytaniami i analizą przykładów.
            </li>
          </ol>
        </div>
      </section>

      <section className="section section--tight" id="zapis">
        <div className="wrap split">
          <div className="stack">
            <h2>Zapisz się</h2>
            <p>Start w poniedziałek 14.12 rano. Po zapisie dostaniesz mail z potwierdzeniem i linkiem do krótkiego testu, który przyda się w dniu pierwszym.</p>
            <p className="muted">
              Jeśli chcesz najpierw sprawdzić, gdzie jesteś, zrób <Link href="/test-lidera" className="text-link">test wąskiego gardła</Link> albo policz <Link href="/kalkulator-delegowania" className="text-link">koszt przejmowania zadań</Link>.
            </p>
          </div>
          <SignupForm source="wyzwanie" button="Zapisuję się na wyzwanie" done="/wyzwanie/dziekuje" />
        </div>
      </section>

      <section className="section section--lavender">
        <div className="wrap split">
          <h2>Kto prowadzi</h2>
          <div className="stack">
            <p>
              Łukasz Chomicz. Ponad 20 lat w logistyce i KEP, z tego 15 lat na stanowiskach kierowniczych. Były Dyrektor Dystryktu 108 Toastmasters. Ponad 70 osób zmentorowanych w 500+ godzinach sesji. Współautor czterech książek o rozwoju i przywództwie. Dziś prowadzi mentoring dla menedżerów i właścicieli firm w Linkaris.
            </p>
            <Bullets points={["Po wyzwaniu możesz złożyć plan na 2027 na żywo: warsztat online 19.12, 17:00-20:00, 297 zł brutto."]} />
            <Link href="/warsztat" className="text-link">
              Zobacz program warsztatu
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
