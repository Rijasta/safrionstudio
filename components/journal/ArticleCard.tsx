import Link from "next/link";
import clsx from "clsx";
import { ArtCover } from "@/components/ui/ArtCover";
import type { Article } from "@/lib/types";

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export function ArticleCard({ article, large = false, className }: { article: Article; large?: boolean; className?: string }) {
  return (
    <article className={clsx("group", className)}>
      <Link href={`/journal/${article.slug}`} className="block" data-cursor="Read">
        <div className={clsx("relative overflow-hidden rounded-[4px]", large ? "aspect-[4/3]" : "aspect-[4/3]")}>
          <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-105">
            <ArtCover cover={article.cover} label={article.title} showTag={false} className="absolute inset-0" />
          </div>
          <span className="eyebrow absolute left-3 top-3 rounded-full bg-ink px-2.5 py-1 text-[0.6rem] text-paper">{article.category}</span>
        </div>
        <div className="mt-5 flex items-center gap-3 text-xs text-paper/50">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span aria-hidden>·</span>
          <span>{article.readingTime} min read</span>
          {article.isSample && <span className="eyebrow text-gold">Sample</span>}
        </div>
        <h3
          className={clsx(
            "mt-3 font-[family-name:var(--font-display)] font-medium leading-[1.15] tracking-tight transition-colors group-hover:text-gold",
            large ? "text-2xl md:text-3xl" : "text-xl",
          )}
        >
          {article.title}
        </h3>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-paper/60">{article.excerpt}</p>
      </Link>
    </article>
  );
}
