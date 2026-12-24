import { Bullets, PageHead } from "@/components/Blocks";
import { courseUrl, landing } from "@/content/landing";
import { loadPage, pageMetadata, type PageProps } from "@/lib/page";

export const generateMetadata = async ({ params }: PageProps) => {
  const { locale } = await loadPage(params);
  const t = landing[locale].course;
  return pageMetadata(params, "/kurs", () => ({ title: t.title, description: t.lede }));
};

export default async function CoursePage({ params }: PageProps) {
  const { locale } = await loadPage(params);
  const t = landing[locale].course;
  return (
    <>
      <PageHead icon="rezultaty" title={t.title} lede={t.lede} />
      <section className="section">
        <div className="wrap stack">
          <h2>{t.heading}</h2>
          <Bullets points={t.points} />
          <p>{t.plans}</p>
          <div className="cta-row">
            <a className="btn btn--accent" href={courseUrl} target="_blank" rel="noopener noreferrer">
              {t.action}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
