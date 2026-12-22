"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Maximize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { SectionLabel } from "@/components/ui/Button";

const fmt = (t: number) => {
  if (!Number.isFinite(t)) return "0:00";
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
};

/**
 * Full-width showreel with custom controls. The frame opens from an inset
 * card to full bleed as it scrolls into view.
 */
export function Showreel({ src, poster, isPlaceholder = true }: { src?: string; poster?: string; isPlaceholder?: boolean }) {
  const section = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [started, setStarted] = useState(false);

  useLayoutEffect(() => {
    if (!section.current || !frame.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame.current,
        { clipPath: "inset(10% 14% 10% 14% round 12px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: { trigger: section.current, start: "top 85%", end: "top 10%", scrub: true },
        },
      );
    }, section);
    return () => ctx.revert();
  }, []);

  // Pause when scrolled away (and pick up metadata that loaded before hydration)
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (v.readyState >= 1 && Number.isFinite(v.duration)) setDuration(v.duration);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting && !v.paused) v.pause();
    }, { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v || !src) return;
    setStarted(true);
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <section ref={section} aria-label="Studio showreel" className="relative bg-ink pb-24 md:pb-40">
      <div className="container-x mb-8 flex items-end justify-between">
        <SectionLabel n="04">Studio showreel</SectionLabel>
        {isPlaceholder && <span className="eyebrow rounded-full border border-dashed border-gold/60 px-3 py-1 text-gold">Placeholder reel</span>}
      </div>

      <div ref={frame} className="relative aspect-[4/5] w-full overflow-hidden bg-ink-3 sm:aspect-video" data-cursor={playing ? "Pause" : "Play"}>
        <video
          ref={video}
          className="absolute inset-0 h-full w-full object-cover"
          src={src}
          poster={poster}
          muted={muted}
          playsInline
          preload="metadata"
          loop
          onClick={toggle}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          aria-label="Safrion Studio showreel"
        />

        {/* Title card + big play button before first play */}
        <div
          className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-6 bg-ink/35 transition-opacity duration-700 md:gap-10 ${started ? "opacity-0" : "opacity-100"}`}
        >
          <p className="display text-[clamp(2.2rem,9vw,9rem)] text-paper">
            Show<span className="text-gold">reel</span>
          </p>
          <button
            type="button"
            onClick={toggle}
            tabIndex={started ? -1 : 0}
            aria-label="Play showreel"
            className={`grid h-20 w-20 place-items-center rounded-full bg-gold text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] hover:scale-110 md:h-28 md:w-28 ${
              started ? "" : "pointer-events-auto"
            }`}
          >
            <Play className="ml-1 h-7 w-7 fill-current" />
          </button>
        </div>

        {/* Custom control bar */}
        <div
          className={`absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-ink/80 to-transparent px-[var(--gutter)] pb-5 pt-12 text-paper transition-opacity duration-500 md:gap-5 ${
            started ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"} className="grid h-10 w-10 place-items-center rounded-full bg-gold text-ink">
            {playing ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
          </button>
          <span className="w-10 text-xs tabular-nums text-paper/80">{fmt(time)}</span>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.05}
            value={time}
            onChange={(e) => {
              const v = video.current;
              if (v) v.currentTime = Number(e.target.value);
            }}
            aria-label="Seek"
            className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-paper/25 accent-gold [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gold"
            style={{ background: `linear-gradient(90deg, #E2BC41 ${(time / (duration || 1)) * 100}%, rgba(242,240,234,.25) 0)` }}
          />
          <span className="w-10 text-xs tabular-nums text-paper/60">{fmt(duration)}</span>
          <button type="button" onClick={() => setMuted((m) => !m)} aria-label={muted ? "Unmute" : "Mute"} className="grid h-10 w-10 place-items-center rounded-full border border-paper/25 hover:border-gold">
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => video.current?.requestFullscreen?.()}
            aria-label="Fullscreen"
            className="hidden h-10 w-10 place-items-center rounded-full border border-paper/25 hover:border-gold sm:grid"
          >
            <Maximize className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
