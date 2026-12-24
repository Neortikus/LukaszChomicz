import { BookButton, PageHead } from "@/components/Blocks";
import { landing } from "@/content/landing";
import { loadPage, pageMetadata, type PageProps } from "@/lib/page";

export const generateMetadata = async ({ params }: PageProps) => {
  const { locale } = await loadPage(params);
  const t = landing[locale].consultation;
  return pageMetadata(params, "/konsultacje", () => ({ title: t.title, description: t.lede }));
};

export default async function ConsultationPage({ params }: PageProps) {
  const { locale, c } = await loadPage(params);
  const t = landing[locale].consultation;
  return (
    <>
      <PageHead image="/images/hero-gory2.webp" title={t.title} lede={t.lede} />
      <section className="section">
        <div className="wrap stack">
          <p>{t.note}</p>
          <div className="cta-row">
            <BookButton c={c} variant="accent" />
          </div>
        </div>
      </section>
    </>
  );
}
