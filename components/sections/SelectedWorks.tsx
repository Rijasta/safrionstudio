import { ProjectCard } from "@/components/work/ProjectCard";
import { Button, SectionLabel } from "@/components/ui/Button";
import { SplitReveal } from "@/components/ui/SplitReveal";
import type { Project } from "@/lib/types";

/**
 * Asymmetric editorial grid. Each row pairs a wide and a tall card and
 * alternates sides; the tall card is offset vertically to break the grid.
 */
const layout = [
  "md:col-span-7",
  "md:col-span-4 md:col-start-9 md:mt-40",
  "md:col-span-4 md:-mt-10",
  "md:col-span-7 md:col-start-6 md:mt-28",
  "md:col-span-4 md:col-start-2 md:mt-20",
];

export function SelectedWorks({ projects }: { projects: Project[] }) {
  return (
    <section id="work" aria-labelledby="works-title" className="relative bg-ink py-24 md:py-40">
      <div className="container-x">
        <div className="mb-16 grid gap-8 md:mb-24 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionLabel n="01">Selected work</SectionLabel>
            <SplitReveal
              as="h2"
              id="works-title"
              className="display mt-6 text-[clamp(2.6rem,8vw,8.5rem)]"
              lines={[
                <>Selected</>,
                <>
                  Works <sup className="align-super text-[0.25em] tracking-normal text-gold">({String(projects.length).padStart(2, "0")})</sup>
                </>,
              ]}
            />
          </div>
          <p className="max-w-sm text-paper/65 md:col-span-4 md:justify-self-end">
            Brands, websites and content for businesses across manufacturing, education, sport and wellness.
          </p>
        </div>

        <div className="grid gap-x-8 gap-y-16 md:grid-cols-12 md:gap-y-0">
          {projects.slice(0, 5).map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} className={layout[i % layout.length]} />
          ))}
          <div className="flex items-end md:col-span-4 md:col-start-8 md:mt-20">
            <div className="w-full border-t border-paper/15 pt-6">
              <p className="mb-6 text-sm text-paper/60">
                Full case studies are being prepared. Project visuals shown are placeholders until final assets are added.
              </p>
              <Button href="/work">View All Projects</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
