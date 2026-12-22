import { PageHero } from "@/components/ui/PageHero";
import { ArticleCard } from "@/components/journal/ArticleCard";
import { Reveal } from "@/components/ui/SplitReveal";
import { getArticles } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Journal",
  description: "Branding insights, digital marketing knowledge and notes from inside the Safrion studio.",
  path: "/journal",
});

export default async function JournalPage() {
  const articles = await getArticles();
  return (
    <>
      <PageHero
        label="Journal"
        lines={[<>Notes from</>, <span key="j" className="text-gold">the studio</span>]}
        intro="Branding insights, digital marketing knowledge, our creative process and studio updates."
      />
      <section className="bg-ink pb-24 md:pb-40">
        <div className="container-x grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 0.08} className={i % 3 === 1 ? "lg:mt-24" : i % 3 === 2 ? "lg:mt-12" : ""}>
              <ArticleCard article={a} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
