import { BookButton, Bullets, FaqList, Items, PageHead, Photo, Quotes, SectionHeading, Steps } from "@/components/Blocks";
import { ContactForm } from "@/components/ContactForm";
import { landing } from "@/content/landing";
import { loadPage, pageMetadata, type PageProps } from "@/lib/page";

export const generateMetadata = async ({ params }: PageProps) => {
  const { locale } = await loadPage(params);
  const t = landing[locale].academy;
  return pageMetadata(params, "/akademia-lidera", () => ({ title: t.title, description: t.lede }));
};

export default async function AcademyPage({ params }: PageProps) {
  const { locale, c } = await loadPage(params);
  const t = landing[locale].academy;
  const form = {
    ...c.contact.form,
    topics: [t.formTopic],
    submit: t.formSubmit,
    message: t.formMessage,
    messageHint: t.formHint,
  };
  return (
    <>
      <PageHead image="/images/scena-3.webp" title={t.title} lede={t.lede}>
        <a href="#zapisy" className="btn btn--accent">
          {t.join}
        </a>
        <BookButton c={c} variant="ghost-light" />
      </PageHead>

      <section className="section">
        <div className="wrap split">
          <div className="stack">
            {t.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="stack">
            <h2>{t.includedTitle}</h2>
            <Bullets points={t.included} />
          </div>
        </div>
      </section>

      <section className="section section--lavender">
        <div className="wrap split">
          <SectionHeading>{t.howTitle}</SectionHeading>
          <Steps items={t.how} />
        </div>
      </section>

      <section className="section">
        <div className="wrap stack">
          <SectionHeading>{t.topicsTitle}</SectionHeading>
          <div style={{ marginTop: 32 }}>
            <Items c={c} items={t.topics} />
          </div>
        </div>
      </section>

      <section className="section section--lavender">
        <div className="wrap split split--center">
          <div className="stack">
            <h2>{t.forTitle}</h2>
            <Bullets points={t.forWhom} />
            <p>{t.notPromised}</p>
          </div>
          <div className="stack">
            <h2>{t.hostTitle}</h2>
            {t.host.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dusk">
        <div className="wrap">
          <div className="section-head">
            <h2>{t.testimonialsTitle}</h2>
          </div>
          <Quotes items={c.testimonials.mentoring} more={c.testimonials.more} />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <SectionHeading>{t.faqTitle}</SectionHeading>
          <FaqList items={t.faq} />
        </div>
      </section>

      <section className="section section--lavender" id="zapisy">
        <div className="wrap split">
          <div className="stack">
            <h2>{t.formTitle}</h2>
            <p>
              <strong>{t.priceTitle}.</strong> {t.price}
            </p>
            <p>{t.formBody}</p>
            <div className="cta-row">
              <BookButton c={c} variant="ghost" />
            </div>
          </div>
          <ContactForm f={form} />
        </div>
      </section>
    </>
  );
}
