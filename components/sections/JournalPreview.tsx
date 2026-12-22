import { ArticleCard } from "@/components/journal/ArticleCard";
import { Button, SectionLabel } from "@/components/ui/Button";
import { Reveal, SplitReveal } from "@/components/ui/SplitReveal";
import type { Article } from "@/lib/types";

export function JournalPreview({ articles }: { articles: Article[] }) {
  const [first, ...rest] = articles;
  return (
    <section aria-labelledby="journal-title" className="bg-ink py-24 md:py-40">
      <div className="container-x">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8 md:mb-20">
          <div>
            <SectionLabel n="07">Journal</SectionLabel>
            <SplitReveal as="h2" id="journal-title" className="display mt-6 text-[clamp(2.4rem,7vw,7.5rem)]" lines={[<>Insights</>, <>& notes</>]} />
          </div>
          <Button href="/journal" variant="outline">
            All articles
          </Button>
        </div>

        <div className="grid gap-14 md:grid-cols-12 md:gap-8">
          {first && (
            <Reveal className="md:col-span-6">
              <ArticleCard article={first} large />
            </Reveal>
          )}
          {rest.slice(0, 2).map((a, i) => (
            <Reveal key={a.slug} delay={0.1 * (i + 1)} className={i === 0 ? "md:col-span-3 md:mt-24" : "md:col-span-3 md:mt-48"}>
              <ArticleCard article={a} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
