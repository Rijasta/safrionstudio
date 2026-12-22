"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import type { StudioInfo } from "@/lib/types";
import { NAV } from "@/lib/nav";



const ease = [0.76, 0, 0.24, 1] as const;

export function MenuOverlay({ open, onClose, studio }: { open: boolean; onClose: () => void; studio: StudioInfo }) {
  const pathname = usePathname();
  const first = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (open) window.setTimeout(() => first.current?.focus({ preventScroll: true }), 500);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[60] overflow-y-auto bg-ink-2"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(100% 0 0% 0)" }}
          transition={{ duration: 0.9, ease }}
        >
          {/* gold sweep that leads the panel */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-full bg-gold"
            initial={{ scaleY: 1, transformOrigin: "bottom" }}
            animate={{ scaleY: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.15 }}
          />
          <div className="container-x relative flex min-h-full flex-col pb-10 pt-[calc(var(--header-h)+3vh)]">
            <div className="grid flex-1 gap-12 lg:grid-cols-12">
              <nav aria-label="Primary" className="lg:col-span-8">
                <ul className="group/nav">
                  {NAV.map((item, i) => {
                    const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                    return (
                      <li key={item.href} className="overflow-hidden border-b border-paper/10">
                        <motion.div
                          initial={{ y: "110%" }}
                          animate={{ y: "0%" }}
                          exit={{ y: "-110%", transition: { duration: 0.4, ease } }}
                          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.35 + i * 0.06 }}
                        >
                          <Link
                            ref={i === 0 ? first : undefined}
                            href={item.href}
                            onClick={onClose}
                            aria-current={active ? "page" : undefined}
                            className="group/link flex items-baseline gap-4 py-2 transition-opacity duration-300 group-hover/nav:opacity-40 hover:!opacity-100 md:gap-8 md:py-3"
                          >
                            <span className="eyebrow w-8 text-mute">0{i + 1}</span>
                            <span className="display relative text-[clamp(2.4rem,7.4vw,6.8rem)] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/link:translate-x-4">
                              {item.label}
                              {active && <span className="ml-3 inline-block h-[0.18em] w-[0.18em] -translate-y-[0.9em] rounded-full bg-gold align-middle" />}
                            </span>
                          </Link>
                        </motion.div>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <motion.aside
                className="flex flex-col justify-end gap-10 lg:col-span-3 lg:col-start-10"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <div>
                  <p className="eyebrow mb-4 text-mute">Start a project</p>
                  <a href={`mailto:${studio.email}`} className="block text-lg text-paper hover:text-gold">
                    {studio.email}
                  </a>
                  <a href={`https://wa.me/${studio.whatsapp.number}`} target="_blank" rel="noopener noreferrer" className="mt-1 block text-paper/70 hover:text-gold">
                    WhatsApp {studio.whatsapp.display}
                  </a>
                </div>
                <div>
                  <p className="eyebrow mb-4 text-mute">Follow</p>
                  <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    {studio.socials.map((s) => (
                      <li key={s.label}>
                        <a href={s.href} className="text-paper/80 hover:text-gold">
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <Button href="/contact" className="self-start">
                  Let&apos;s Talk
                </Button>
              </motion.aside>
            </div>
            <p className="eyebrow mt-12 text-mute">{studio.statement}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
