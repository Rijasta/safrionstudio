"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { MenuOverlay } from "./MenuOverlay";
import type { StudioInfo } from "@/lib/types";
import { getLenis } from "@/lib/motion";

export function Header({ studio }: { studio: StudioInfo }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light" | "gold">("dark");

  // Read the theme of whatever section sits under the header.
  const sampleTheme = () => {
    const y = 44;
    const stack = document.elementsFromPoint(window.innerWidth / 2, y);
    const hit = stack.find((el) => !el.closest("header") && !el.closest("#site-menu"));
    const t = (hit?.closest("[data-theme]") as HTMLElement | null)?.dataset.theme;
    setTheme(t === "light" || t === "gold" ? t : "dark");
  };
  const pathname = usePathname();
  const btn = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240 && !open);
    setScrolled(y > 40);
    sampleTheme();
  });

  // Close on route change and re-read the theme once the new page paints
  useEffect(() => {
    setOpen(false);
    const id = window.setTimeout(sampleTheme, 50);
    const id2 = window.setTimeout(sampleTheme, 900);
    return () => {
      window.clearTimeout(id);
      window.clearTimeout(id2);
    };
  }, [pathname]);

  const onLight = theme !== "dark" && !open;
  const barBg = theme === "gold" ? "bg-gold/80" : theme === "light" ? "bg-paper/75" : "bg-ink/70";

  // Lock scroll + Escape to close
  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        btn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-[65]"
      >
        <div
          className={`container-x flex h-[var(--header-h)] items-center justify-between transition-[background-color,backdrop-filter] duration-500 ${
            scrolled && !open ? `${barBg} backdrop-blur-md` : ""
          }`}
        >
          <Link href="/" aria-label="Safrion Studio, home" className={`relative z-[61] text-[1.35rem] transition-colors duration-500 ${onLight ? "text-ink" : "text-paper"}`}>
            <Logo />
          </Link>

          <div className="relative z-[61] flex items-center gap-3 sm:gap-5">
            <AnimatePresence>
              {!open && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="hidden sm:block">
                  <Button href="/contact" variant={theme === "gold" ? "paper" : "gold"} className={theme === "gold" ? "!bg-ink !text-paper" : ""}>
                    Let&apos;s Talk
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
            <button
              ref={btn}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              className={`group flex h-11 items-center gap-3 rounded-full border pl-4 pr-2 text-[0.8rem] font-medium transition-colors duration-500 ${
                onLight ? "border-ink/25 text-ink hover:border-ink" : "border-paper/20 text-paper hover:border-gold"
              }`}
            >
              <span className="relative h-[1.2em] overflow-hidden">
                <span className={`block transition-transform duration-500 ease-[var(--ease-out-expo)] ${open ? "-translate-y-full" : ""}`}>
                  Menu
                </span>
                <span className={`absolute left-0 top-full block transition-transform duration-500 ease-[var(--ease-out-expo)] ${open ? "-translate-y-full" : ""}`}>
                  Close
                </span>
              </span>
              <span className={`relative grid h-7 w-7 place-items-center rounded-full transition-colors duration-500 ${theme === "gold" && !open ? "bg-ink [&>span]:bg-gold" : "bg-gold"}`} aria-hidden>
                <span className={`absolute h-[1.5px] w-3 bg-ink transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
                <span className={`absolute h-[1.5px] w-3 bg-ink transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
              </span>
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>
      </motion.header>
      <MenuOverlay open={open} onClose={() => setOpen(false)} studio={studio} />
    </>
  );
}
