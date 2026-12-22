import clsx from "clsx";
import type { Cover } from "@/lib/types";

/**
 * Art-directed placeholder cover. Renders a real image or video when one is
 * supplied; otherwise draws a generated composition with a clear
 * "placeholder" tag so it is never mistaken for client work.
 */
export function ArtCover({
  cover,
  label,
  className,
  showTag = true,
  priority = false,
  title,
}: {
  cover: Cover;
  label?: string;
  className?: string;
  showTag?: boolean;
  priority?: boolean;
  title?: string;
}) {
  if (cover.image) {
    return (
      <div className={clsx(!className?.includes("absolute") && "relative", "overflow-hidden", className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cover.image}
          alt={label || title || ""}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    );
  }

  const fg = cover.ink === "light" ? "#f2f0ea" : "#111111";
  return (
    <div
      className={clsx(!className?.includes("absolute") && "relative", "overflow-hidden", className)}
      style={{ background: cover.tone, color: fg, containerType: "inline-size" }}
      role="img"
      aria-label={label ? `${label} (placeholder artwork)` : "Placeholder artwork"}
    >
      <Motif cover={cover} />
      {title && (
        <span
          aria-hidden
          className="display pointer-events-none absolute bottom-[9%] left-[6%] right-[6%] text-[clamp(1.4rem,7.5cqi,4.6rem)] leading-[0.9] opacity-90"
        >
          {title}
        </span>
      )}
      {showTag && (
        <span
          className="eyebrow absolute left-[5%] top-[7%] rounded-full px-2.5 py-1 text-[0.6rem]"
          style={{ background: fg, color: cover.tone }}
        >
          Placeholder visual
        </span>
      )}
    </div>
  );
}

function Motif({ cover }: { cover: Cover }) {
  const a = cover.accent;
  const common = "absolute inset-0 h-full w-full";
  switch (cover.motif) {
    case "grid":
      return (
        <svg className={common} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden>
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 32} y1="0" x2={i * 32} y2="300" stroke={a} strokeOpacity={0.18} strokeWidth="0.6" />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 32} x2="400" y2={i * 32} stroke={a} strokeOpacity={0.18} strokeWidth="0.6" />
          ))}
          <path d="M-20 250 L190 40 L420 270" fill="none" stroke={a} strokeWidth="2.2" />
          <circle cx="190" cy="40" r="5" fill={a} />
          <circle cx="190" cy="40" r="22" fill="none" stroke={a} strokeOpacity={0.5} />
        </svg>
      );
    case "bloom":
      return (
        <svg className={common} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden>
          {Array.from({ length: 8 }).map((_, i) => (
            <ellipse key={i} cx="290" cy="110" rx="34" ry="96" fill={a} fillOpacity={0.16} transform={`rotate(${i * 22.5} 290 110)`} />
          ))}
          <circle cx="290" cy="110" r="22" fill={a} />
        </svg>
      );
    case "petal":
      return (
        <svg className={common} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden>
          {Array.from({ length: 5 }).map((_, i) => (
            <path key={i} d="M300 120 C 260 60, 300 20, 300 20 C 300 20, 340 60, 300 120Z" fill={a} fillOpacity={0.85 - i * 0.12} transform={`rotate(${i * 72} 300 120) translate(0 -6)`} />
          ))}
          <circle cx="300" cy="120" r="70" fill="none" stroke={a} strokeOpacity={0.35} />
          <circle cx="300" cy="120" r="110" fill="none" stroke={a} strokeOpacity={0.18} />
        </svg>
      );
    case "track":
      return (
        <svg className={common} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden>
          {Array.from({ length: 6 }).map((_, i) => (
            <rect key={i} x={120 + i * 14} y={-40 + i * 14} width={420 - i * 28} height={240 - i * 28} rx={120 - i * 14} fill="none" stroke={a} strokeOpacity={0.75 - i * 0.1} strokeWidth="1.6" />
          ))}
        </svg>
      );
    case "leaf":
      return (
        <svg className={common} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <path d="M240 260 C 220 160, 280 60, 380 20 C 390 120, 340 220, 240 260Z" fill={a} fillOpacity={0.85} />
          <path d="M240 260 C 290 180, 330 110, 380 20" fill="none" stroke={cover.tone} strokeWidth="2" />
          <circle cx="150" cy="90" r="46" fill={a} fillOpacity={0.18} />
        </svg>
      );
    case "ribbon":
    default:
      return (
        <svg className={common} viewBox="0 0 1460 612" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <path
            d="M-200 558.5H578A126.5 126.5 0 0 0 578 305.5H178A126.5 126.5 0 0 1 178 52.5H1282A126.5 126.5 0 0 1 1282 305.5H832"
            fill="none"
            stroke={a}
            strokeOpacity={0.9}
            strokeWidth="26"
            transform="translate(380 40) scale(0.72)"
          />
        </svg>
      );
  }
}
