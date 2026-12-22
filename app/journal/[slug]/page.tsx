import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ArtCover } from "@/components/ui/ArtCover";
import { ArticleCard, formatDate } from "@/components/journal/ArticleCard";
import { Button, SectionLabel } from "@/components/ui/Button";
import { ImageReveal, SplitReveal } from "@/components/ui/SplitReveal";
import { getArticle, getArticles } from "@/lib/cms";
import { JsonLd, SITE_URL, pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await getArticle(slug);
  if (!a) return {};
  return pageMeta({ title: a.title, description: a.excerpt, path: `/journal/${a.slug}`, type: "article" });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [article, all] = await Promise.all([getArticle(slug), getArticles()]);
  if (!article) notFound();
  const more = all.filter((a) => a.slug !== slug).slice(0, 2);

  return (
    <article>
      <header className="bg-ink pb-14 pt-[calc(var(--header-h)+10vh)]">
        <div className="container-x">
          <Link href="/journal" className="eyebrow inline-flex items-center gap-2 text-mute hover:text-gold">
            <ArrowLeft className="h-3.5 w-3.5" /> Journal
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-paper/55">
            <span className="eyebrow rounded-full bg-gold px-2.5 py-1 text-[0.6rem] text-ink">{article.category}</span>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span>·</span>
            <span>{article.readingTime} min read</span>
            <span>·</span>
            <span>{article.author}</span>
            {article.isSample && <span className="eyebrow text-gold">Sample article</span>}
          </div>
          <SplitReveal
            as="h1"
            immediate
            delay={0.4}
            className="mt-6 max-w-[22ch] font-[family-name:var(--font-display)] text-[clamp(2rem,5.6vw,5.4rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
            text={article.title}
          />
        </div>
      </header>

      <ImageReveal className="container-x relative">
        <div className="relative aspect-[16/8] overflow-hidden rounded-[4px]">
          <ArtCover cover={article.cover} label={article.title} showTag={false} className="absolute inset-0" />
        </div>
      </ImageReveal>

      <div className="bg-ink py-20 md:py-28">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <aside className="md:col-span-3">
            <p className="text-lg leading-relaxed text-paper/80 md:sticky md:top-32">{article.excerpt}</p>
          </aside>
          <div className="prose-safrion md:col-span-7 md:col-start-5">
            {article.body.map((b, i) =>
              b.type === "h2" ? (
                <h2 key={i}>{b.text}</h2>
              ) : b.type === "quote" ? (
                <blockquote key={i}>{b.text}</blockquote>
              ) : (
                <p key={i}>{b.text}</p>
              ),
            )}
            <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-paper/15 pt-8">
              <p className="text-paper/70">Working on something similar?</p>
              <Button href="/contact">Let&apos;s Talk</Button>
            </div>
          </div>
        </div>
      </div>

      {more.length > 0 && (
        <section className="border-t border-paper/10 bg-ink py-24">
          <div className="container-x">
            <SectionLabel className="mb-10">Keep reading</SectionLabel>
            <div className="grid gap-12 md:grid-cols-2 md:gap-8">
              {more.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.date,
          author: { "@type": "Organization", name: article.author },
          publisher: { "@id": `${SITE_URL}/#organization` },
          mainEntityOfPage: `${SITE_URL}/journal/${article.slug}`,
        }}
      />
    </article>
  );
}
