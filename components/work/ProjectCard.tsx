"use client";
import Link from "next/link";
import { useRef } from "react";
import clsx from "clsx";
import { ArtCover } from "@/components/ui/ArtCover";
import { ImageReveal } from "@/components/ui/SplitReveal";
import type { Project } from "@/lib/types";

const aspect: Record<NonNullable<Project["feature"]>, string> = {
  wide: "aspect-[4/3] md:aspect-[16/11]",
  tall: "aspect-[4/5] md:aspect-[4/5]",
  square: "aspect-square",
};

export function ProjectCard({ project, index, className }: { project: Project; index: number; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const href = `/work/${project.slug}`;
  const category = project.services[0] ?? project.industry;

  return (
    <article className={clsx("group", className)}>
      <Link
        href={href}
        data-cursor="View"
        aria-label={`${project.title}, ${project.industry}. View case study`}
        onMouseEnter={() => video.current?.play().catch(() => {})}
        onMouseLeave={() => video.current?.pause()}
        className="block"
      >
        <ImageReveal className={clsx("relative rounded-[4px]", aspect[project.feature ?? "square"])}>
          <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]">
            <ArtCover cover={project.cover} label={project.title} title={project.title} className="absolute inset-0" />
            {project.cover.previewVideo && (
              <video
                ref={video}
                src={project.cover.previewVideo}
                muted
                loop
                playsInline
                preload="none"
                className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            )}
          </div>
        </ImageReveal>

        <div className="mt-4 flex items-start justify-between gap-6 border-t border-paper/15 pt-4">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-medium tracking-tight md:text-xl">
              <span className="bg-gradient-to-r from-gold to-gold bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-700 ease-[var(--ease-out-expo)] group-hover:bg-[length:100%_1px]">
                {project.client}
              </span>
            </h3>
            <p className="mt-1 text-sm text-paper/55">{category}</p>
          </div>
          <div className="flex shrink-0 items-center gap-3 text-sm text-paper/55">
            <span>{project.year ?? "Year TBC"}</span>
            <span className="eyebrow text-gold">({String(index + 1).padStart(2, "0")})</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
