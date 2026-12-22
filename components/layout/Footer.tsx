import Link from "next/link";
import { LogoMark } from "@/components/ui/Logo";
import { NAV } from "@/lib/nav";
import type { Service, StudioInfo } from "@/lib/types";

export function Footer({ studio, services }: { studio: StudioInfo; services: Service[] }) {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink-2 pt-24 text-paper md:pt-32">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <LogoMark className="h-10 w-auto text-gold" />
            <p className="mt-8 max-w-sm font-[family-name:var(--font-display)] text-xl leading-snug tracking-tight md:text-2xl">
              {studio.statement}
            </p>
            <p className="mt-4 max-w-sm text-sm text-paper/60">{studio.supporting}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <p className="eyebrow mb-5 text-mute">Studio</p>
            <ul className="space-y-2.5 text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-paper/80 transition-colors hover:text-gold">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="eyebrow mb-5 text-mute">Services</p>
            <ul className="space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services#${s.slug}`} className="text-paper/80 transition-colors hover:text-gold">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-2">
            <p className="eyebrow mb-5 text-mute">Contact</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${studio.email}`} className="text-paper/80 hover:text-gold">
                  {studio.email}
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${studio.whatsapp.number}`} target="_blank" rel="noopener noreferrer" className="text-paper/80 hover:text-gold">
                  WhatsApp
                </a>
              </li>
              <li className="text-paper/50">{studio.location}</li>
            </ul>
            <p className="eyebrow mb-4 mt-8 text-mute">Social</p>
            <ul className="space-y-2.5 text-sm">
              {studio.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="text-paper/80 hover:text-gold">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-paper/10 py-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {studio.legalName}. All rights reserved.</p>
          <p>Strategy · Design · Technology · Storytelling</p>
        </div>
      </div>

      {/* Oversized wordmark that bleeds off the bottom edge */}
      <p
        aria-hidden
        className="display pointer-events-none select-none whitespace-nowrap px-[var(--gutter)] text-center text-[19.5vw] leading-[0.78] text-paper/[0.06] translate-y-[14%]"
      >
        SAFRION
      </p>
    </footer>
  );
}
