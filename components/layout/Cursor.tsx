"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, isFinePointer, prefersReducedMotion } from "@/lib/motion";

/**
 * Desktop-only custom cursor. Elements can set data-cursor="View" (or any
 * short label) to grow the cursor into a labelled disc.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");
    return () => document.documentElement.classList.remove("has-cursor");
  }, []);

  useEffect(() => {
    if (!enabled || !dot.current) return;
    const el = dot.current;
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });

    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor], a, button, [role=button], input, textarea, select, label");
      if (!t) {
        setLabel(null);
        el.dataset.state = "idle";
      } else if (t.dataset.cursor) {
        setLabel(t.dataset.cursor);
        el.dataset.state = "label";
      } else {
        setLabel(null);
        el.dataset.state = "link";
      }
    };
    const leave = () => gsap.to(el, { opacity: 0, duration: 0.2 });
    const enter = () => gsap.to(el, { opacity: 1, duration: 0.2 });
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div
      ref={dot}
      aria-hidden
      data-state="idle"
      className="pointer-events-none fixed left-0 top-0 z-[100] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-ink transition-[width,height,mix-blend-mode] duration-300 ease-[var(--ease-out-expo)]
        data-[state=idle]:h-3 data-[state=idle]:w-3
        data-[state=link]:h-12 data-[state=link]:w-12 data-[state=link]:mix-blend-difference
        data-[state=label]:h-24 data-[state=label]:w-24"
      style={{ left: 0, top: 0 }}
    >
      <span className="eyebrow text-[0.62rem] transition-opacity duration-200" style={{ opacity: label ? 1 : 0 }}>
        {label}
      </span>
    </div>
  );
}
