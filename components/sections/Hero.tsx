"use client";
import { useLayoutEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { Button } from "@/components/ui/Button";
import { SR_PATH } from "@/components/ui/Logo";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import type { StudioInfo } from "@/lib/types";

export function Hero({ studio }: { studio: StudioInfo }) {
  const root = useRef<HTMLElement>(null);
  const line = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // The monogram draws itself as one continuous line: idea → identity.
      if (line.current) {
        const len = line.current.getTotalLength();
        gsap.fromTo(line.current, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 3.2, ease: "power2.inOut", delay: 0.4 });
      }
      gsap.from("[data-hero-fade]", { opacity: 0, y: 20, duration: 1.2, ease: "expo.out", stagger: 0.08, delay: 1.1 });

      // Scroll: content drifts up, the backdrop pushes in.
      gsap.to("[data-hero-copy]", {
        yPercent: -18,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-bg]", {
        scale: 1.15,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink">
      {/* Backdrop: showreel video when supplied, otherwise a generated cinematic field */}
      <div data-hero-bg className="grain absolute inset-0 -z-10 overflow-hidden">
        {studio.heroVideo ? (
          <video className="h-full w-full object-cover opacity-55" src={studio.heroVideo} autoPlay muted loop playsInline preload="metadata" />
        ) : (
          <>
            <div className="absolute -left-[20%] top-[-30%] h-[90vh] w-[90vh] rounded-full bg-gold/25 blur-[140px] motion-safe:animate-[drift_18s_ease-in-out_infinite_alternate]" />
            <div className="absolute -right-[15%] bottom-[-35%] h-[80vh] w-[80vh] rounded-full bg-bronze/25 blur-[150px] motion-safe:animate-[drift_22s_ease-in-out_infinite_alternate-reverse]" />
            <svg viewBox="-60 -60 1580 732" className="absolute left-1/2 top-1/2 w-[150vw] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[0.16] md:w-[115vw]" aria-hidden>
              <path ref={line} d={SR_PATH} fill="none" stroke="#E2BC41" strokeWidth="2.2" />
              <path d={SR_PATH} fill="none" stroke="#f2f0ea" strokeOpacity="0.08" strokeWidth="103" />
            </svg>
          </>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink" />
      </div>

      <div data-hero-copy className="container-x flex flex-1 flex-col pb-8 pt-[calc(var(--header-h)+4vh)] md:pb-12">
        {/* Meta row */}
        <div className="grid grid-cols-2 gap-6 text-[0.78rem] text-paper/60 md:grid-cols-12">
          <p data-hero-fade className="eyebrow md:col-span-3">
            Independent
            <br />
            creative studio
          </p>
          <ul data-hero-fade className="hidden leading-relaxed md:col-span-3 md:col-start-7 md:block">
            <li>Branding & Strategy</li>
            <li>Web Design & Development</li>
            <li>Digital Marketing</li>
            <li>Content & Film</li>
          </ul>
          <p data-hero-fade className="eyebrow text-right md:col-span-3 md:col-start-10">
            {studio.location}
          </p>
        </div>

        <div className="mt-auto">
          <h1 id="hero-title" className="sr-only">
            We create brands that move people.
          </h1>
          <div aria-hidden>
            {/* Mobile gets its own line breaks so the type can run larger */}
            <SplitReveal
              immediate
              delay={0.35}
              className="display text-[12.6vw] md:hidden"
              lines={[
                <>We create</>,
                <>brands</>,
                <>
                  <span className="text-mute">that</span> <span className="text-gold">move</span>
                </>,
                <>people.</>,
              ]}
            />
            <SplitReveal
              immediate
              delay={0.35}
              className="display hidden text-[clamp(2.3rem,9.6vw,11.5rem)] md:block"
              lines={[
                <>We create</>,
                <>
                  Brands <span className="text-mute">that</span>
                </>,
                <>
                  <span className="text-gold">Move</span> people.
                </>,
              ]}
            />
          </div>

          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end">
            <p data-hero-fade className="max-w-md text-base leading-relaxed text-paper/75 md:col-span-5 md:text-lg">
              Branding, digital experiences and visual storytelling for ambitious businesses.
            </p>
            <div data-hero-fade className="flex flex-wrap items-center gap-3 md:col-span-5 md:col-start-8 md:justify-end">
              <Button href="/work">Explore Our Work</Button>
              <Button href="/contact" variant="outline">
                Start a Project
              </Button>
            </div>
          </div>

          <div data-hero-fade className="mt-10 flex items-center justify-between border-t border-paper/10 pt-5 text-xs text-paper/50">
            <span className="flex items-center gap-2">
              <ArrowDown className="h-3.5 w-3.5 motion-safe:animate-bounce" aria-hidden /> Scroll to explore
            </span>
            <span className="hidden sm:inline">{studio.statement}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
