import { Button, SectionLabel } from "@/components/ui/Button";
import { Reveal, SplitReveal } from "@/components/ui/SplitReveal";
import { LogoMark } from "@/components/ui/Logo";

const pillars = [
  { n: "01", title: "Strategy", text: "Clear thinking about who you serve and why you win." },
  { n: "02", title: "Design", text: "Identities and interfaces with a point of view." },
  { n: "03", title: "Technology", text: "Fast, robust builds your team can actually run." },
  { n: "04", title: "Storytelling", text: "Content and film that people feel, not just see." },
];

export function AboutIntro() {
  return (
    <section data-theme="light" aria-labelledby="about-title" className="relative overflow-hidden bg-paper py-24 text-ink md:py-40">
      <LogoMark className="pointer-events-none absolute -right-[12vw] top-16 w-[60vw] text-ink/[0.04]" title="" />
      <div className="container-x relative">
        <SectionLabel n="02" className="!text-mute-2">
          About Safrion
        </SectionLabel>
        <SplitReveal
          as="h2"
          id="about-title"
          className="display mt-6 max-w-[16ch] text-[clamp(2.4rem,7vw,7.5rem)]"
          lines={[<>Good ideas</>, <>deserve great</>, <>execution.</>]}
        />

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12">
          <div className="md:col-span-5 md:col-start-2">
            <SplitReveal
              as="p"
              className="font-[family-name:var(--font-display)] text-[clamp(1.25rem,2vw,1.85rem)] font-normal leading-[1.3] tracking-tight"
              text="Safrion is an independent creative studio. We combine strategy, design, technology and storytelling to build brands and digital experiences that move businesses forward."
            />
          </div>
          <Reveal className="space-y-5 text-[0.98rem] leading-relaxed text-ink/70 md:col-span-4 md:col-start-8">
            <p>
              We stay small on purpose. Every project gets senior attention from the first workshop to the final frame, with strategists,
              designers, developers and filmmakers working as one team rather than handing work down a line.
            </p>
            <p>
              Our belief is simple: an idea only matters once it's executed well. So we care as much about the details of a launch as
              the big idea behind it.
            </p>
            <div className="pt-4">
              <Button href="/about" variant="gold" className="!bg-ink !text-paper">
                About the studio
              </Button>
            </div>
          </Reveal>
        </div>

        <ul className="mt-20 grid border-t border-ink/15 sm:grid-cols-2 md:mt-28 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal
              as="li"
              key={p.n}
              delay={i * 0.08}
              className="group border-b border-ink/15 py-8 transition-colors sm:px-6 sm:[&:nth-child(odd)]:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:[&:not(:first-child)]:pl-6"
            >
              <span className="eyebrow text-mute-2">({p.n})</span>
              <h3 className="mt-6 font-[family-name:var(--font-display)] text-2xl font-medium tracking-tight">{p.title}</h3>
              <p className="mt-2 max-w-[26ch] text-sm text-ink/65">{p.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
