import clsx from "clsx";

/** SR monogram, traced from the supplied logo. Inherits currentColor unless `gold`. */
export function LogoMark({ className, gold = false, title = "Safrion" }: { className?: string; gold?: boolean; title?: string }) {
  const paint = gold ? "url(#sr-gold)" : "currentColor";
  return (
    <svg viewBox="0 0 1460 612" className={className} role="img" aria-label={title}>
      {gold && (
        <defs>
          <linearGradient id="sr-gold" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#A7865B" />
            <stop offset="1" stopColor="#E5CA9C" />
          </linearGradient>
        </defs>
      )}
      <path
        fill="none"
        stroke={paint}
        strokeWidth={103}
        d="M0 558.5H578A126.5 126.5 0 0 0 578 305.5H178A126.5 126.5 0 0 1 178 52.5H1282A126.5 126.5 0 0 1 1282 305.5H832"
      />
      <path fill={paint} d="M1026 356C1052 356 1092 372 1106 386L1313 612H1460L1223 356Z" />
    </svg>
  );
}

/** Mark + wordmark lockup used in the header and footer. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={clsx("inline-flex items-center gap-3", className)}>
      <LogoMark className="h-[0.95em] w-auto" />
      <span className="font-[family-name:var(--font-display)] text-[0.82em] font-semibold tracking-[0.2em]">
        SAFRION
      </span>
    </span>
  );
}

/** The monogram's centre-line only. Used for line-drawing animations. */
export const SR_PATH =
  "M0 558.5H578A126.5 126.5 0 0 0 578 305.5H178A126.5 126.5 0 0 1 178 52.5H1282A126.5 126.5 0 0 1 1282 305.5H832";
export const SR_LEG = "M1026 356C1052 356 1092 372 1106 386L1313 612H1460L1223 356Z";
