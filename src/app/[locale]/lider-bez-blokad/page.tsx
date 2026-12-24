import { Bullets, PageHead } from "@/components/Blocks";
import { ContactForm } from "@/components/ContactForm";
import { landing } from "@/content/landing";
import { loadPage, pageMetadata, type PageProps } from "@/lib/page";

export const generateMetadata = async ({ params }: PageProps) => {
  const { locale } = await loadPage(params);
  const t = landing[locale].leader;
  return pageMetadata(params, "/lider-bez-blokad", () => ({ title: t.title, description: t.lede }));
};

export default async function LeaderWorkshopPage({ params }: PageProps) {
  const { locale, c } = await loadPage(params);
  const t = landing[locale].leader;
  const form = { ...c.contact.form, topics: [t.formTopic], submit: t.formSubmit };
  return (
    <>
      <PageHead image="/images/hero-gory2.webp" title={t.title} lede={t.lede} />

      <section className="section">
        <div className="wrap stack">
          <h2>{t.programTitle}</h2>
          {t.days.map((d) => (
            <div key={d.title} className="stack">
              <h3>{d.title}</h3>
              <Bullets points={d.points} />
            </div>
          ))}
        </div>
      </section>

      <section className="section section--lavender">
        <div className="wrap split">
          <div className="stack">
            <h2>{t.priceTitle}</h2>
            <p>
              <strong>{t.price}</strong>
            </p>
          </div>
          <Bullets points={t.included} />
        </div>
      </section>

      <section className="section" id="rejestracja">
        <div className="wrap split">
          <div className="stack">
            <h2>{t.formTitle}</h2>
            <p>{t.formBody}</p>
          </div>
          <ContactForm f={form} />
        </div>
      </section>
    </>
  );
}
