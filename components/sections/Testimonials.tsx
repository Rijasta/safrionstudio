"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play } from "lucide-react";
import clsx from "clsx";
import { SectionLabel } from "@/components/ui/Button";
import type { StudioInfo, Testimonial } from "@/lib/types";

const ease = [0.16, 1, 0.3, 1] as const;

export function Testimonials({ testimonials, clients }: { testimonials: Testimonial[]; clients: StudioInfo["clients"] }) {
  const [active, setActive] = useState(0);
  const t = testimonials[active];
  const video = testimonials.find((x) => x.videoUrl !== undefined);
  const anyPlaceholder = testimonials.some((x) => x.isPlaceholder);

  return (
    <section data-theme="light" aria-labelledby="testimonials-title" className="bg-paper py-24 text-ink md:py-40">
      <div className="container-x">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionLabel n="06" className="!text-mute-2">
            Client words
          </SectionLabel>
          {anyPlaceholder && (
            <span className="eyebrow rounded-full border border-dashed border-ink/40 px-3 py-1 text-ink/60">Placeholder testimonials. Awaiting approved quotes</span>
          )}
        </div>
        <h2 id="testimonials-title" className="sr-only">
          Client testimonials
        </h2>

        <div className="mt-12 grid gap-14 md:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span aria-hidden className="display block text-[7rem] leading-[0.6] text-gold [-webkit-text-stroke:1px_#111]">
              “
            </span>
            <div className="min-h-[15rem] md:min-h-[18rem]" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.figure key={t.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.7, ease }}>
                  <blockquote className="font-[family-name:var(--font-display)] text-[clamp(1.5rem,3.2vw,3rem)] font-normal leading-[1.15] tracking-[-0.02em]">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4 text-sm">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-ink font-[family-name:var(--font-display)] text-xs text-gold">
                      {t.name.slice(0, 1)}
                    </span>
                    <span>
                      <span className="block font-medium">{t.name}</span>
                      <span className="text-ink/60">
                        {t.role}, {t.company}
                      </span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex gap-2" role="tablist" aria-label="Choose testimonial">
              {testimonials.map((x, i) => (
                <button
                  key={x.id}
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Testimonial ${i + 1}`}
                  onClick={() => setActive(i)}
                  className={clsx("h-2 rounded-full transition-all duration-500", i === active ? "w-12 bg-ink" : "w-2 bg-ink/25 hover:bg-ink/50")}
                />
              ))}
            </div>
          </div>

          {/* Video testimonial slot */}
          {video && (
            <div className="lg:col-span-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-ink text-paper" data-cursor="Play">
                {video.videoUrl ? (
                  <video src={video.videoUrl} poster={video.poster} controls playsInline preload="none" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full flex-col justify-between p-6">
                    <span className="eyebrow self-start rounded-full bg-paper px-2.5 py-1 text-[0.6rem] text-ink">Placeholder video</span>
                    <span className="grid h-20 w-20 place-items-center self-center rounded-full bg-gold text-ink">
                      <Play className="ml-1 h-6 w-6 fill-current" />
                    </span>
                    <p className="text-sm text-paper/70">Video testimonial slot. Upload a client film and poster frame in the CMS.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Client roll (type only; real logos can replace these in the CMS) */}
        <div className="mt-24 border-t border-ink/15 pt-8 md:mt-32">
          <p className="eyebrow mb-8 text-mute-2">Clients we&apos;ve worked with</p>
          <ul className="grid grid-cols-1 gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-5">
            {clients.map((c) => (
              <li key={c.name} className="bg-paper">
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col justify-between gap-6 p-6 transition-colors hover:bg-ink hover:text-paper">
                  <span className="eyebrow text-ink/50 group-hover:text-gold">{c.industry}</span>
                  <span className="font-[family-name:var(--font-display)] text-lg font-medium leading-tight tracking-tight">{c.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
