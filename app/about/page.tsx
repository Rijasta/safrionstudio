import { PageHero } from "@/components/ui/PageHero";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { SectionLabel } from "@/components/ui/Button";
import { Reveal, SplitReveal } from "@/components/ui/SplitReveal";
import { LogoMark } from "@/components/ui/Logo";
import { getServices, getStudio, getTeam } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About",
  description: "Safrion is an independent creative studio combining strategy, design, technology and storytelling.",
  path: "/about",
});

const principles = [
  { t: "Clarity over noise", d: "If a brand can't be explained in a sentence, it can't be remembered. We simplify until it's sharp." },
  { t: "Craft in the details", d: "Type, timing, the last frame of a film. Small things are what make work feel premium." },
  { t: "One team, one voice", d: "Strategy, design, web, marketing and film sit together, so nothing gets lost in a handover." },
  { t: "Built to perform", d: "Beautiful is the minimum. The work has to load fast, convert and keep paying back." },
];

export default async function AboutPage() {
  const [studio, services, team] = await Promise.all([getStudio(), getServices(), getTeam()]);
  return (
    <>
      <PageHero
        label="About the studio"
        lines={[<>Ideas into</>, <>identity.</>, <span key="i" className="text-gold">Identity into impact.</span>]}
        intro={studio.supporting}
      />
      <AboutIntro />

      {/* Principles */}
      <section className="bg-ink py-24 md:py-40">
        <div className="container-x grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel n="03">Philosophy</SectionLabel>
            <SplitReveal as="h2" className="display mt-6 text-[clamp(2.2rem,4.6vw,4.6rem)]" lines={[<>How we</>, <>work</>]} />
            <LogoMark className="mt-14 hidden w-40 text-gold md:block" />
          </div>
          <ol className="md:col-span-7 md:col-start-6">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 0.05} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-paper/15 py-8 last:border-b">
                <span className="eyebrow pt-2 text-gold">0{i + 1}</span>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium tracking-tight md:text-3xl">{p.t}</h3>
                  <p className="mt-3 max-w-lg text-paper/65">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-ink-2 py-24 md:py-36">
        <div className="container-x">
          <SectionLabel n="04">Capabilities</SectionLabel>
          <div className="mt-12 grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-5">
            {services.map((s) => (
              <div key={s.slug} className="bg-ink-2 p-6">
                <span className="eyebrow text-gold">{s.number}</span>
                <h3 className="mt-6 font-[family-name:var(--font-display)] text-lg font-medium leading-tight tracking-tight">{s.title}</h3>
                <ul className="mt-5 space-y-1.5 text-sm text-paper/60">
                  {s.subservices.slice(0, 4).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-ink py-24 md:py-36">
        <div className="container-x">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SectionLabel n="05">The team</SectionLabel>
            {team.some((t) => t.isPlaceholder) && (
              <span className="eyebrow rounded-full border border-dashed border-gold/60 px-3 py-1 text-gold">Placeholder profiles</span>
            )}
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {team.map((m) => (
              <li key={m.id}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[4px] bg-ink-3">
                  {m.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.photo} alt={m.name} loading="lazy" className="h-full w-full object-cover" />
                  ) : (
                    <LogoMark className="absolute left-1/2 top-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 text-paper/10" title="" />
                  )}
                </div>
                <p className="mt-4 font-medium">{m.name}</p>
                <p className="text-sm text-paper/55">{m.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClientsMarquee clients={studio.clients} label="Clients" />
      <ContactCTA studio={studio} services={services} />
    </>
  );
}
