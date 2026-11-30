import { PageHead } from "@/components/Blocks";
import { Calculator } from "@/components/campaign/Calculator";
import { loadPage, pageMetadata, type PageProps } from "@/lib/page";

export async function generateMetadata({ params }: PageProps) {
  const base = await pageMetadata(params, "/kalkulator-delegowania", () => ({
    title: "Ile kosztuje Cię przejmowanie zadań zespołu? Kalkulator",
    description: "Wpisz pięć liczb i zobacz orientacyjny roczny koszt czasu, który zabierasz sobie i zespołowi.",
  }));
  const { locale } = await params;
  return locale === "pl" ? base : { ...base, robots: { index: false, follow: true } };
}

export default async function Kalkulator({ params }: PageProps) {
  await loadPage(params);
  return (
    <>
      <PageHead
        title="Ile kosztuje Cię przejmowanie zadań zespołu?"
        lede="Wpisz kilka liczb. Zobaczysz orientacyjny koszt czasu, który zabierasz sobie i zespołowi."
      />
      <section className="section section--tight">
        <div className="wrap cp-narrow">
          <Calculator />
        </div>
      </section>
    </>
  );
}
