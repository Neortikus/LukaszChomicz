import { Bullets, FaqList, PageHead, Photo, SectionHeading, Steps } from "@/components/Blocks";
import { ContactForm } from "@/components/ContactForm";
import { landing } from "@/content/landing";
import { loadPage, pageMetadata, type PageProps } from "@/lib/page";

export const generateMetadata = async ({ params }: PageProps) => {
  const { locale } = await loadPage(params);
  const t = landing[locale].lider2027;
  return pageMetadata(params, "/wydarzenia/lider-2027", () => ({ title: `Lider 2027. ${t.title}`, description: t.lede }));
};

export default async function Leader2027Page({ params }: PageProps) {
  const { locale, c } = await loadPage(params);
  const t = landing[locale].lider2027;
  const form = {
    ...c.contact.form,
    topics: [t.formTopic],
    submit: t.formSubmit,
    message: t.formMessage,
    messageHint: t.formHint,
  };
  return (
    <>
      <PageHead image="/images/szkolenia-warsztat.webp" title={t.title} lede={t.lede}>
        <a href="#rezerwacja" className="btn btn--accent">
          {t.book}
        </a>
      </PageHead>

      <section className="section">
        <div className="wrap split">
          <div className="stack">
            {t.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="stack">
            <h2>{t.outcomesTitle}</h2>
            <Bullets points={t.outcomes} />
          </div>
        </div>
      </section>

      <section className="section section--lavender">
        <div className="wrap split">
          <SectionHeading>{t.planTitle}</SectionHeading>
          <Steps items={t.plan} />
        </div>
      </section>

      <section className="section">
        <div className="wrap split split--center">
          <div className="stack">
            <h2>{t.forTitle}</h2>
            <Bullets points={t.forWhom} />
            <p>{t.notFor}</p>
            <h2 style={{ marginTop: 32 }}>{t.hostTitle}</h2>
            <p>{t.host}</p>
          </div>
          <Photo src="/images/portret3.webp" alt={c.about.portraitAlt} shape="tall" />
        </div>
      </section>

      <section className="section section--dusk">
        <div className="wrap split">
          <div className="stack">
            <h2>{t.priceTitle}</h2>
            {t.prices.map((p) => (
              <p key={p}>
                <strong>{p}</strong>
              </p>
            ))}
            <p>{t.seats}</p>
          </div>
          <div className="stack">
            <h3>{t.includedTitle}</h3>
            <Bullets points={t.included} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <SectionHeading>{t.faqTitle}</SectionHeading>
          <FaqList items={t.faq} />
        </div>
      </section>

      <section className="section section--lavender" id="rezerwacja">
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
