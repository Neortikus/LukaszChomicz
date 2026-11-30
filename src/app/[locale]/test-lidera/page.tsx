import { PageHead } from "@/components/Blocks";
import { Quiz } from "@/components/campaign/Quiz";
import { loadPage, pageMetadata, type PageProps } from "@/lib/page";

export async function generateMetadata({ params }: PageProps) {
  const base = await pageMetadata(params, "/test-lidera", () => ({
    title: "Test Wąskiego Gardła Lidera",
    description: "15 pytań, 3 minuty. Zobacz, w którym miejscu Twoja praca zatrzymuje zespół i co zrobić jako pierwsze.",
  }));
  const { locale } = await params;
  return locale === "pl" ? base : { ...base, robots: { index: false, follow: true } };
}

export default async function TestLidera({ params }: PageProps) {
  await loadPage(params);
  return (
    <>
      <PageHead
        title="Test Wąskiego Gardła Lidera"
        lede="15 pytań, 3 minuty. Zobaczysz, w którym miejscu Twoja praca zatrzymuje zespół i co zrobić jako pierwsze."
      />
      <section className="section section--tight">
        <div className="wrap cp-narrow">
          <Quiz />
        </div>
      </section>
    </>
  );
}
