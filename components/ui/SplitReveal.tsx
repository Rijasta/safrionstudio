"use client";
import { useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";
import clsx from "clsx";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/motion";

type Props = {
  as?: ElementType;
  /** Explicit lines (preferred for headlines so breaks are art-directed). */
  lines?: ReactNode[];
  /** Free text, revealed word by word. */
  text?: string;
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** Animate on mount instead of on scroll. */
  immediate?: boolean;
  id?: string;
};

/** Masked, staggered typography reveal. Content stays readable without JS. */
export function SplitReveal({
  as: Tag = "div",
  lines,
  text,
  className,
  lineClassName,
  delay = 0,
  stagger,
  immediate = false,
  id,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;
    const targets = root.querySelectorAll<HTMLElement>(".line-inner");
    const ctx = gsap.context(() => {
      gsap.set(targets, { yPercent: 115, rotate: lines ? 3 : 0 });
      const tween = {
        yPercent: 0,
        rotate: 0,
        duration: lines ? 1.25 : 0.9,
        ease: "expo.out",
        stagger: stagger ?? (lines ? 0.09 : 0.018),
        delay,
      };
      if (immediate) gsap.to(targets, tween);
      else
        gsap.to(targets, {
          ...tween,
          scrollTrigger: { trigger: root, start: "top 88%", once: true },
        });
    }, root);
    return () => ctx.revert();
  }, [delay, immediate, lines, stagger]);

  return (
    <Tag ref={ref} id={id} className={className}>
      {lines
        ? lines.map((l, i) => (
            <span key={i} className={clsx("line-mask", lineClassName)}>
              <span className="line-inner">{l}</span>
            </span>
          ))
        : text?.split(" ").map((w, i) => (
            <span key={i} className="word-mask">
              <span className="line-inner">{w}&nbsp;</span>
            </span>
          ))}
    </Tag>
  );
}

/** Fade/slide in a block when it enters the viewport. */
export function Reveal({
  children,
  className,
  y = 40,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(el, {
        y,
        opacity: 0,
        duration: 1.1,
        delay,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    });
    return () => ctx.revert();
  }, [y, delay]);
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/** Clip-path image reveal with gentle inner parallax. */
export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const inner = el.firstElementChild as HTMLElement | null;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: "inset(18% 8% 18% 8%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.5,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        },
      );
      if (inner) {
        gsap.fromTo(
          inner,
          { yPercent: -2.5, scale: 1.06 },
          {
            yPercent: 2.5,
            scale: 1.06,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      }
    });
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className={clsx("overflow-hidden", className)}>
      {children}
    </div>
  );
}

export { ScrollTrigger };
