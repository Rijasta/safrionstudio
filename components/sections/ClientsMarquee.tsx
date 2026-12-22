import type { StudioInfo } from "@/lib/types";

/** Scrolling roll of client names, set as type (no logos are reproduced). */
export function ClientsMarquee({ clients, label = "Trusted by" }: { clients: StudioInfo["clients"]; label?: string }) {
  const row = [...clients, ...clients];
  return (
    <section aria-label="Clients" className="border-y border-paper/10 bg-ink py-6 md:py-8">
      <div className="container-x mb-4 flex items-center justify-between md:hidden">
        <p className="eyebrow text-mute">{label}</p>
      </div>
      <div className="flex items-center">
        <p className="eyebrow hidden shrink-0 px-[var(--gutter)] text-mute md:block">{label}</p>
        <div className="marquee relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <ul className="marquee-track flex w-max items-center" style={{ ["--marquee-speed" as string]: "36s" }}>
            {[...row, ...row].map((c, i) => (
              <li key={i} aria-hidden={i >= clients.length} className="flex items-center">
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={i >= clients.length ? -1 : undefined}
                  className="whitespace-nowrap px-6 font-[family-name:var(--font-display)] text-xl font-medium tracking-tight text-paper/85 transition-colors hover:text-gold md:px-10 md:text-3xl"
                >
                  {c.name}
                </a>
                <span className="h-2 w-2 rounded-full bg-gold" aria-hidden />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
