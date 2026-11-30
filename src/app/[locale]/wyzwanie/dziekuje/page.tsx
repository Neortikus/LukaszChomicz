import { PageHead } from "@/components/Blocks";
import { Link } from "@/i18n/navigation";
import { loadPage, pageMetadata, type PageProps } from "@/lib/page";

export async function generateMetadata({ params }: PageProps) {
  const base = await pageMetadata(params, "/wyzwanie/dziekuje", () => ({ title: "Jesteś zapisany", description: "Potwierdzenie zapisu na wyzwanie." }));
  return { ...base, robots: { index: false, follow: false } };
}

export default async function WyzwanieDziekuje({ params }: PageProps) {
  await loadPage(params);
  return (
    <>
      <PageHead title="Jesteś zapisany" lede="Start w poniedziałek 14.12 rano. Potwierdzenie wysłaliśmy na Twój adres email. Jeśli go nie widzisz, sprawdź folder ze spamem." />
      <section className="section section--tight">
        <div className="wrap cp-narrow stack">
          <h2>Zrób teraz jedną rzecz</h2>
          <p>Wypełnij test (5 minut). Jego wynik przyda Ci się w zadaniu z dnia pierwszego.</p>
          <div className="cta-row">
            <Link href="/test-lidera" className="btn btn--accent">
              Test Wąskiego Gardła Lidera
            </Link>
          </div>
          <p className="muted">Znasz kogoś, kto jest w podobnej sytuacji? Prześlij mu link: lukaszchomicz.pl/wyzwanie</p>
        </div>
      </section>
    </>
  );
}
