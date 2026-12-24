import { CtaBand, Items, PageHead, SectionHeading } from "@/components/Blocks";
import { loadPage, pageMetadata, type PageProps } from "@/lib/page";
import { Link } from "@/i18n/navigation";

export const generateMetadata = ({ params }: PageProps) =>
  pageMetadata(params, "/kursy", (c) => ({
    title: c.courses.intro.title,
    description: c.courses.intro.lede,
  }));

export default async function CoursesPage({ params }: PageProps) {
  const { c } = await loadPage(params);
  const k = c.courses;
  return (
    <>
      <PageHead icon="rezultaty" title={k.intro.title} lede={k.intro.lede} />

      <section className="section">
        <div className="wrap stack">
          <SectionHeading>{k.free.title}</SectionHeading>
          <div style={{ marginTop: 32 }}>
            <Items c={c} items={k.free.items} />
          </div>
        </div>
      </section>

      <section className="section section--lavender">
        <div className="wrap split">
          <h2>{k.online.title}</h2>
          <div className="stack">
            <p>{k.online.body}</p>
            <Link className="btn btn--ghost" href="/kurs">
              {k.online.action}
            </Link>
          </div>
        </div>
      </section>

      <CtaBand c={c} />
    </>
  );
}
