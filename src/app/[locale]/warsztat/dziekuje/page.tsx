import { PageHead } from "@/components/Blocks";
import { Link } from "@/i18n/navigation";
import { loadPage, pageMetadata, type PageProps } from "@/lib/page";

export async function generateMetadata({ params }: PageProps) {
  const base = await pageMetadata(params, "/warsztat/dziekuje", () => ({ title: "Dziękuję", description: "Potwierdzenie zapisu." }));
  return { ...base, robots: { index: false, follow: false } };
}

export default async function WarsztatDziekuje({ params }: PageProps) {
  await loadPage(params);
  return (
    <>
      <PageHead title="Dziękuję" lede="Zapisałem Twój adres. Przed zamknięciem sprzedaży dostaniesz przypomnienie z programem." />
      <section className="section section--tight">
        <div className="wrap cp-narrow stack">
          <p>Jeśli chcesz zarezerwować miejsce od razu, wróć na stronę warsztatu.</p>
          <div className="cta-row">
            <Link href="/warsztat" className="btn btn--accent">
              Wróć do warsztatu
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
