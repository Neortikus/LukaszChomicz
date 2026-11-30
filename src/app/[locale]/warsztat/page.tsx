import { Bullets, FaqList, PageHead } from "@/components/Blocks";
import { SignupForm } from "@/components/campaign/SignupForm";
import { Link } from "@/i18n/navigation";
import { site } from "@/content/site";
import { loadPage, pageMetadata, type PageProps } from "@/lib/page";

/* Link płatności ustawiasz w Vercelu: NEXT_PUBLIC_PAYMENT_LINK. Bez niego przycisk otwiera mail z rezerwacją. */
const PAY = process.env.NEXT_PUBLIC_PAYMENT_LINK || `mailto:${site.email}?subject=${encodeURIComponent("Rezerwacja: Lider 2027, 19.12")}`;

export async function generateMetadata({ params }: PageProps) {
  const base = await pageMetadata(params, "/warsztat", () => ({
    title: "Lider 2027. Warsztat online 19.12",
    description: "Warsztat online dla liderów, 19.12, 17:00-20:00, 297 zł brutto. Mapa decyzji, proces do oddania, chroniony czas, plan 90 dni.",
  }));
  const { locale } = await params;
  return locale === "pl" ? base : { ...base, robots: { index: false, follow: true } };
}

const FAQ = [
  { q: "Czy będzie nagranie?", a: "Tak, na 30 dni dla uczestników." },
  { q: "Czy muszę brać udział w wyzwaniu?", a: "Nie, ale ułatwi Ci pracę na warsztacie." },
  { q: "Czy dostanę fakturę?", a: "Tak, podaj dane przy zakupie." },
  { q: "Co jeśli nie zdążę?", a: "Nagranie będzie dostępne, ale ćwiczenia najlepiej robić na żywo." },
  { q: "Ile osób weźmie udział?", a: "Do 30, żeby było miejsce na pytania i ćwiczenia w parach." },
];

export default async function Warsztat({ params }: PageProps) {
  await loadPage(params);
  return (
    <>
      <PageHead
        title="Lider 2027"
        lede="Warsztat online na żywo. Sobota 19.12, 17:00-20:00. Trzy godziny pracy na Twoich własnych sprawach. 297 zł brutto, do 30 osób."
      >
        <a href={PAY} className="btn btn--accent">
          Rezerwuję miejsce
        </a>
      </PageHead>

      <section className="section section--tight">
        <div className="wrap split">
          <h2>Problem</h2>
          <p>
            Koniec roku pokazuje, co w firmie naprawdę zależy od Ciebie. Jeśli lista rzeczy, które tylko Ty możesz zrobić, rośnie szybciej niż zespół, rok 2027 będzie wyglądał tak samo jak ten.
          </p>
        </div>
      </section>

      <section className="section section--lavender">
        <div className="wrap split">
          <h2>Co zrobisz podczas warsztatu</h2>
          <Bullets
            points={[
              "Zdiagnozujesz własne wąskie gardło na danych ze swojego tygodnia.",
              "Zbudujesz matrycę decyzji: co zostaje u Ciebie, co oddajesz, co przestajesz robić.",
              "Przygotujesz jeden proces do oddania razem ze standardem i miarą wyniku.",
              "Ustawisz chroniony czas w kalendarzu na pierwszy kwartał 2027.",
              "Wyjdziesz z planem 90 dni: jedna decyzja i jeden proces do oddania, z terminami.",
            ]}
          />
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap split">
          <h2>Program</h2>
          <ul className="cp-program">
            <li><time>17:00-17:20</time><span>Diagnoza wąskiego gardła</span></li>
            <li><time>17:20-18:10</time><span>Delegowanie bez chaosu: matryca decyzji i ćwiczenie na Twoim procesie</span></li>
            <li><time>18:10-18:20</time><span>Przerwa</span></li>
            <li><time>18:20-19:10</time><span>Chroniony czas i rytm tygodnia</span></li>
            <li><time>19:10-19:40</time><span>Plan 90 dni na 2027</span></li>
            <li><time>19:40-20:00</time><span>Pytania i kolejne kroki</span></li>
          </ul>
        </div>
      </section>

      <section className="section section--lavender">
        <div className="wrap split">
          <h2>Co dostajesz</h2>
          <Bullets
            points={[
              "3 godziny pracy na żywo z ćwiczeniami na własnych sprawach.",
              "Zeszyt ćwiczeń w PDF.",
              "Nagranie na 30 dni.",
              "Możliwość zadawania pytań w trakcie.",
            ]}
          />
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap split">
          <h2>Dla kogo, a dla kogo nie</h2>
          <div className="stack">
            <p>Dla właścicieli firm i menedżerów z zespołem, którzy chcą zacząć rok z decyzjami, a nie z postanowieniami.</p>
            <p className="muted">
              Jeśli pracujesz sam i nie masz komu niczego oddać, połowa ćwiczeń nie będzie dla Ciebie. Jeśli szukasz teorii bez pracy na własnych sprawach, warsztat Cię rozczaruje. Nie obiecuję awansu, wzrostu przychodów ani zmiany w zespole. Obiecuję strukturę pracy i plan, który wykonasz sam.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--dusk">
        <div className="wrap split split--center">
          <div className="stack">
            <h2>297 zł brutto</h2>
            <p>Sprzedaż do piątku 18.12, 23:59. Faktura na życzenie. Jeśli zdecydujesz się na Sprint Lidera do 26.12, cena warsztatu zostanie zaliczona na poczet Sprintu.</p>
            <p className="muted" style={{ fontSize: "0.9rem" }}>
              Uczestnicy zachowują poufność przykładów innych osób. Zasady zakupu i nagrywania: <Link href="/regulamin" className="text-link">regulamin</Link>.
            </p>
          </div>
          <div className="cta-row">
            <a href={PAY} className="btn btn--accent">
              Rezerwuję miejsce
            </a>
          </div>
        </div>
      </section>

      <section className="section section--tight" id="lista">
        <div className="wrap split">
          <div className="stack">
            <h2>Nie jesteś pewien?</h2>
            <p>Zostaw adres, a wyślę Ci przypomnienie przed zamknięciem sprzedaży i program w mailu. Zapis nie jest zakupem.</p>
          </div>
          <SignupForm source="warsztat" button="Wyślijcie mi przypomnienie" done="/warsztat/dziekuje" />
        </div>
      </section>

      <section className="section section--lavender">
        <div className="wrap split">
          <h2>Kto prowadzi</h2>
          <p>
            Łukasz Chomicz. Ponad 20 lat w logistyce i KEP, z tego 15 lat na stanowiskach kierowniczych. Były Dyrektor Dystryktu 108 Toastmasters. Ponad 70 osób zmentorowanych w 500+ godzinach sesji. Współautor czterech książek o rozwoju i przywództwie.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <h2 style={{ marginBottom: 28 }}>Pytania</h2>
          <FaqList items={FAQ} />
        </div>
      </section>
    </>
  );
}
