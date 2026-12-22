import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "gold" | "outline" | "paper" | "ghost";

const styles: Record<Variant, string> = {
  gold: "bg-gold text-ink",
  paper: "bg-paper text-ink",
  outline: "border border-current/30 text-current",
  ghost: "text-current",
};

/**
 * Pill CTA. On hover a disc floods the button and the arrow swaps out,
 * a small, confident micro-interaction used everywhere.
 */
export function Button({
  href,
  children,
  variant = "gold",
  className,
  external,
  onClick,
  type = "button",
  icon = true,
}: {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  icon?: boolean;
}) {
  const inner = (
    <>
      <span
        aria-hidden
        className={clsx(
          "absolute inset-0 origin-bottom scale-y-0 rounded-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-y-100",
          variant === "gold" || variant === "paper" ? "bg-ink" : "bg-gold",
        )}
      />
      <span
        className={clsx(
          "relative z-10 transition-colors duration-500",
          variant === "gold" || variant === "paper" ? "group-hover:text-paper" : "group-hover:text-ink",
        )}
      >
        {children}
      </span>
      {icon && (
        <span
          className={clsx(
            "relative z-10 grid h-7 w-7 place-items-center overflow-hidden rounded-full transition-colors duration-500",
            variant === "gold" || variant === "paper" ? "bg-ink text-gold group-hover:bg-gold group-hover:text-ink" : "bg-gold text-ink group-hover:bg-ink group-hover:text-gold",
          )}
        >
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-5 group-hover:-translate-y-5" />
          <ArrowUpRight className="absolute h-4 w-4 -translate-x-5 translate-y-5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      )}
    </>
  );
  const cls = clsx(
    "group relative inline-flex items-center gap-3 overflow-hidden rounded-full py-2 pl-5 text-[0.82rem] font-medium tracking-wide",
    icon ? "pr-2" : "pr-5",
    styles[variant],
    className,
  );
  if (href) {
    if (external || href.startsWith("http") || href.startsWith("mailto") || href.startsWith("#"))
      return (
        <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
          {inner}
        </a>
      );
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}

/** Small numbered section label, e.g. "(03) Services". */
export function SectionLabel({ n, children, className }: { n?: string; children: ReactNode; className?: string }) {
  return (
    <p className={clsx("eyebrow flex items-center gap-3 text-mute", className)}>
      {n && <span className="text-gold">({n})</span>}
      <span>{children}</span>
    </p>
  );
}

/** Dashed-outline box that flags content still to be supplied. */
export function PlaceholderNote({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={clsx("rounded-md border border-dashed border-gold/50 bg-gold/[0.04] p-4 text-sm text-paper/70", className)}>
      <span className="eyebrow mb-1 block text-gold">Placeholder</span>
      {children}
    </div>
  );
}
