import type { ReactNode } from "react";
import { SectionLabel } from "./Button";
import { SplitReveal } from "./SplitReveal";

/** Shared top-of-page block for inner pages. */
export function PageHero({ label, lines, intro, aside }: { label: string; lines: ReactNode[]; intro?: string; aside?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-ink pb-16 pt-[calc(var(--header-h)+10vh)] md:pb-24">
      <div className="container-x">
        <SectionLabel>{label}</SectionLabel>
        <SplitReveal as="h1" immediate delay={0.4} className="display mt-6 text-[clamp(2.6rem,10vw,11rem)]" lines={lines} />
        {(intro || aside) && (
          <div className="mt-12 grid gap-8 md:grid-cols-12">
            {intro && <p className="max-w-xl text-lg leading-relaxed text-paper/70 md:col-span-6">{intro}</p>}
            {aside && <div className="md:col-span-4 md:col-start-9">{aside}</div>}
          </div>
        )}
      </div>
    </section>
  );
}
