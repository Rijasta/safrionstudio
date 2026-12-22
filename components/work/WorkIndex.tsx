"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { ArtCover } from "@/components/ui/ArtCover";
import { ProjectCard } from "./ProjectCard";
import { gsap, isFinePointer } from "@/lib/motion";
import type { Project } from "@/lib/types";

/** Work index with a list view (cursor-follow previews) and a grid view. */
export function WorkIndex({ projects }: { projects: Project[] }) {
  const [view, setView] = useState<"list" | "grid">("list");
  const [hover, setHover] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [fine, setFine] = useState(false);

  useEffect(() => setFine(isFinePointer()), []);

  useEffect(() => {
    if (!fine || !preview.current) return;
    const el = preview.current;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [fine]);

  return (
    <section className="bg-ink pb-24 md:pb-40">
      <div className="container-x">
        <div className="mb-8 flex items-center justify-between border-b border-paper/15 pb-4">
          <p className="eyebrow text-mute">({String(projects.length).padStart(2, "0")}) Projects</p>
          <div className="flex gap-1 rounded-full border border-paper/20 p-1 text-xs" role="group" aria-label="Layout">
            {(["list", "grid"] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => setView(v)}
                className={clsx("rounded-full px-4 py-1.5 capitalize transition-colors", view === v ? "bg-gold text-ink" : "text-paper/70 hover:text-paper")}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        {view === "list" ? (
          <ul onMouseLeave={() => setHover(null)}>
            {projects.map((p, i) => (
              <li key={p.slug} className="border-b border-paper/15">
                <Link
                  href={`/work/${p.slug}`}
                  onMouseEnter={() => setHover(i)}
                  data-cursor="View"
                  className={clsx(
                    "group grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-2 py-7 transition-opacity duration-300 md:grid-cols-12 md:py-10",
                    hover !== null && hover !== i && "md:opacity-35",
                  )}
                >
                  <span className="eyebrow text-gold md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-[family-name:var(--font-display)] text-[clamp(1.6rem,4.6vw,4.6rem)] font-medium uppercase leading-none tracking-[-0.035em] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-4 md:col-span-6">
                    {p.title}
                  </span>
                  <span className="col-start-2 text-sm text-paper/60 md:col-span-3 md:col-start-auto">{p.industry}</span>
                  <span className="col-start-2 text-sm text-paper/45 md:col-span-2 md:col-start-auto md:text-right">{p.location}</span>
                </Link>
                {/* Mobile: show the cover inline */}
                <Link href={`/work/${p.slug}`} className="mb-7 block md:hidden" tabIndex={-1} aria-hidden>
                  <ArtCover cover={p.cover} className="aspect-[16/10] rounded-[4px]" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
            {projects.map((p, i) => (
              <ProjectCard key={p.slug} project={{ ...p, feature: i % 3 === 0 ? "wide" : "square" }} index={i} className={i % 2 === 1 ? "md:mt-32" : ""} />
            ))}
          </div>
        )}
      </div>

      {/* Floating preview */}
      {fine && (
        <div ref={preview} className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block" aria-hidden>
          <AnimatePresence>
            {view === "list" && hover !== null && (
              <motion.div
                key={projects[hover].slug}
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <ArtCover cover={projects[hover].cover} title={projects[hover].title} className="h-[300px] w-[400px] rounded-[4px] shadow-2xl" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}
