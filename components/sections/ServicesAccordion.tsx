"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import clsx from "clsx";
import { ArtCover } from "@/components/ui/ArtCover";
import { Button, SectionLabel } from "@/components/ui/Button";
import { SplitReveal } from "@/components/ui/SplitReveal";
import type { Service } from "@/lib/types";

const ease = [0.16, 1, 0.3, 1] as const;

export function ServicesAccordion({ services, showHeader = true }: { services: Service[]; showHeader?: boolean }) {
  const [open, setOpen] = useState<string | null>(services[0]?.slug ?? null);

  return (
    <section aria-labelledby={showHeader ? "services-title" : undefined} className="bg-ink py-24 md:py-40">
      <div className="container-x">
        {showHeader && (
          <div className="mb-14 grid gap-8 md:mb-20 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <SectionLabel n="03">Services</SectionLabel>
              <SplitReveal
                as="h2"
                id="services-title"
                className="display mt-6 text-[clamp(2.4rem,7vw,7.5rem)]"
                lines={[<>What we</>, <>do best</>]}
              />
            </div>
            <p className="max-w-sm text-paper/65 md:col-span-4 md:justify-self-end">
              Five disciplines under one roof, so your brand, website, campaigns and content all speak with one voice.
            </p>
          </div>
        )}

        <ul className="border-t border-paper/15">
          {services.map((s) => {
            const isOpen = open === s.slug;
            return (
              <li key={s.slug} id={s.slug} className="scroll-mt-32 border-b border-paper/15">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${s.slug}`}
                    onClick={() => setOpen(isOpen ? null : s.slug)}
                    className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-6 text-left md:grid-cols-12 md:gap-8 md:py-9"
                  >
                    <span className="eyebrow text-gold md:col-span-1">{s.number}</span>
                    <span
                      className={clsx(
                        "font-[family-name:var(--font-display)] text-[clamp(1.35rem,3.6vw,3.4rem)] font-medium uppercase leading-[1] tracking-[-0.03em] transition-[color,transform] duration-500 ease-[var(--ease-out-expo)] md:col-span-6",
                        isOpen ? "text-gold" : "group-hover:translate-x-3",
                      )}
                    >
                      {s.title}
                    </span>
                    <span className="hidden text-sm text-paper/55 md:col-span-4 md:block">{s.short}</span>
                    <span
                      className={clsx(
                        "grid h-10 w-10 place-items-center justify-self-end rounded-full border transition-all duration-500 md:col-span-1",
                        isOpen ? "rotate-45 border-gold bg-gold text-ink" : "border-paper/25 group-hover:border-gold",
                      )}
                      aria-hidden
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`panel-${s.slug}`}
                      role="region"
                      aria-label={s.title}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.8, ease }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-8 pb-12 md:grid-cols-12 md:gap-8 md:pb-16">
                        <motion.div
                          initial={{ clipPath: "inset(0 0 100% 0)" }}
                          animate={{ clipPath: "inset(0 0 0% 0)" }}
                          transition={{ duration: 1.1, ease, delay: 0.1 }}
                          className="md:col-span-4 md:col-start-2"
                        >
                          <ArtCover cover={s.cover} label={s.title} className="aspect-[4/3] rounded-[4px]" />
                        </motion.div>
                        <div className="md:col-span-6 md:col-start-7">
                          <p className="text-base leading-relaxed text-paper/80 md:text-lg">{s.overview}</p>
                          <p className="eyebrow mb-4 mt-8 text-mute">What&apos;s included</p>
                          <ul className="grid gap-x-6 sm:grid-cols-2">
                            {s.subservices.map((sub, i) => (
                              <motion.li
                                key={sub}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, ease, delay: 0.2 + i * 0.04 }}
                                className="flex items-center gap-3 border-b border-paper/10 py-2.5 text-sm"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
                                {sub}
                              </motion.li>
                            ))}
                          </ul>
                          <div className="mt-8">
                            <Button href={`/contact?service=${s.slug}`}>Discuss {s.title.split(" ")[0]}</Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
