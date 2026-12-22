"use client";
import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { SectionLabel } from "@/components/ui/Button";
import type { ProcessStage } from "@/lib/types";

/**
 * Desktop: section pins and the five stages travel horizontally while a gold
 * line draws across them. Mobile: a vertical timeline that fills as you scroll.
 */
export function Process({ stages }: { stages: ProcessStage[] }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const distance = () => tr.scrollWidth - window.innerWidth;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 0.8,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
      tl.to(tr, { x: () => -distance(), ease: "none" }, 0);
      tl.fromTo("[data-process-line]", { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
      gsap.utils.toArray<HTMLElement>("[data-stage]").forEach((stage, i) => {
        tl.fromTo(stage.querySelector("[data-stage-dot]"), { scale: 0.4, backgroundColor: "#2b2b29" }, { scale: 1, backgroundColor: "#E2BC41", duration: 0.05 }, i / stages.length);
      });
    });

    mm.add("(max-width: 1023px)", () => {
      gsap.fromTo(
        "[data-process-vline]",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: tr, start: "top 70%", end: "bottom 70%", scrub: true } },
      );
    });

    return () => mm.revert();
  }, [stages.length]);

  return (
    <section ref={root} aria-labelledby="process-title" className="relative overflow-hidden bg-ink-2 lg:h-[100svh]">
      <div className="flex h-full flex-col py-24 lg:py-0">
        <div className="container-x grid gap-6 lg:grid-cols-12 lg:items-end lg:pt-[calc(var(--header-h)+5vh)]">
          <div className="lg:col-span-7">
            <SectionLabel n="05">Creative process</SectionLabel>
            <h2 id="process-title" className="display mt-6 text-[clamp(2.4rem,6.4vw,6.8rem)]">
              From spark
              <br />
              to <span className="text-gold">impact</span>
            </h2>
          </div>
          <p className="max-w-sm text-paper/65 lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            Five stages, one continuous line. The same discipline whether we&apos;re naming a company or shooting its first film.
          </p>
        </div>

        <div className="relative mt-14 flex-1 lg:mt-0 lg:flex lg:items-center">
          {/* mobile guide line */}
          <div className="absolute bottom-0 left-[calc(var(--gutter)+5px)] top-0 w-px bg-paper/10 lg:hidden" aria-hidden>
            <div data-process-vline className="h-full w-full origin-top bg-gold" />
          </div>

          <ol ref={track} className="container-x relative flex flex-col gap-14 lg:w-max lg:max-w-none lg:flex-row lg:gap-0 lg:pr-[20vw]">
            {/* desktop guide line, runs through the stage dots */}
            <li aria-hidden className="pointer-events-none absolute left-[var(--gutter)] right-[20vw] top-2 hidden h-px bg-paper/10 lg:block">
              <div data-process-line className="h-full origin-left bg-gold" />
            </li>
            {stages.map((s) => (
              <li key={s.number} data-stage className="relative pl-10 lg:w-[38vw] lg:max-w-[620px] lg:pl-0 lg:pr-16">
                <span
                  data-stage-dot
                  className="absolute left-0 top-2 h-3 w-3 rounded-full bg-gold lg:relative lg:top-0 lg:mb-10 lg:block lg:h-4 lg:w-4"
                  aria-hidden
                />
                <span className="eyebrow text-gold">Stage {s.number}</span>
                <h3 className="display mt-3 text-[clamp(2.2rem,4.6vw,5rem)]">{s.title}</h3>
                <p className="mt-4 font-[family-name:var(--font-display)] text-lg tracking-tight text-paper/90">{s.line}</p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/60">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
