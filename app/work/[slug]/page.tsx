import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Play } from "lucide-react";
import clsx from "clsx";
import { ArtCover } from "@/components/ui/ArtCover";
import { PlaceholderNote, SectionLabel } from "@/components/ui/Button";
import { ImageReveal, Reveal, SplitReveal } from "@/components/ui/SplitReveal";
import { ProjectCard } from "@/components/work/ProjectCard";
import { getProject, getProjects } from "@/lib/cms";
import { JsonLd, SITE_URL, pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) return {};
  return pageMeta({ title: `${p.client}`, description: p.summary, path: `/work/${p.slug}` });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [project, all] = await Promise.all([getProject(slug), getProjects()]);
  if (!project) notFound();

  const idx = all.findIndex((p) => p.slug === slug);
  const next = all[(idx + 1) % all.length];
  const related = all.filter((p) => p.slug !== slug).slice(0, 2);

  const meta = [
    { k: "Client", v: project.client },
    { k: "Industry", v: project.industry },
    { k: "Location", v: project.location },
    { k: "Services", v: project.services.length ? project.services.join(", ") : "To be confirmed" },
    { k: "Year", v: project.year ?? "To be confirmed" },
  ];

  return (
    <article>
      {/* Hero */}
      <header className="bg-ink pb-14 pt-[calc(var(--header-h)+10vh)]">
        <div className="container-x">
          <div className="flex items-center justify-between">
            <SectionLabel>
              <Link href="/work" className="hover:text-gold">
                Work
              </Link>{" "}
              / Case study
            </SectionLabel>
            {project.isPlaceholder && <span className="eyebrow rounded-full border border-dashed border-gold/60 px-3 py-1 text-gold">Draft case study</span>}
          </div>
          <SplitReveal as="h1" immediate delay={0.4} className="display mt-6 text-[clamp(2.6rem,9vw,10rem)]" lines={[project.title]} />
          <p className="mt-6 max-w-2xl text-lg text-paper/70 md:text-xl">{project.summary}</p>

          <dl className="mt-14 grid grid-cols-2 gap-px border-y border-paper/15 bg-paper/15 md:grid-cols-6">
            {meta.map((m) => (
              <div key={m.k} className="bg-ink py-5 pr-4">
                <dt className="eyebrow text-mute">{m.k}</dt>
                <dd className="mt-2 text-sm text-paper/90">{m.v}</dd>
              </div>
            ))}
            {project.website && (
              <div className="bg-ink py-5 pr-4">
                <dt className="eyebrow text-mute">Website</dt>
                <dd className="mt-2 text-sm">
                  <a href={project.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-gold hover:underline">
                    Visit <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </header>

      <ImageReveal className="relative aspect-[4/5] w-full md:aspect-[21/9]">
        <div className="absolute inset-0">
          <ArtCover cover={project.cover} label={project.title} title={project.title} priority className="absolute inset-0" />
        </div>
      </ImageReveal>

      {/* Overview + client */}
      <section className="bg-ink py-24 md:py-36">
        <div className="container-x grid gap-14 md:grid-cols-12">
          <div className="md:col-span-3">
            <SectionLabel n="01">Overview</SectionLabel>
          </div>
          <div className="md:col-span-8 md:col-start-5">
            <SplitReveal
              as="p"
              className="font-[family-name:var(--font-display)] text-[clamp(1.3rem,2.4vw,2.2rem)] leading-[1.25] tracking-tight"
              text={project.overview}
            />
            <Reveal className="mt-10 grid gap-10 md:grid-cols-2">
              <div>
                <h2 className="eyebrow mb-3 text-mute">About the client</h2>
                <p className="leading-relaxed text-paper/70">{project.clientInfo}</p>
              </div>
              <div>
                <h2 className="eyebrow mb-3 text-mute">Final deliverables</h2>
                {project.deliverables?.length ? (
                  <ul className="space-y-2 text-paper/80">
                    {project.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                        {d}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <PlaceholderNote>List the deliverables Safrion produced for this client.</PlaceholderNote>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Challenge + Strategy */}
      <section data-theme="light" className="bg-paper py-24 text-ink md:py-36">
        <div className="container-x grid gap-16 md:grid-cols-2 md:gap-24">
          {(
            [
              ["02", "The challenge", project.challenge, "Describe the business problem or opportunity the client came to Safrion with."],
              ["03", "Creative strategy", project.strategy, "Explain the core idea and how it answered the challenge."],
            ] as const
          ).map(([n, title, body, hint]) => (
            <Reveal key={n}>
              <p className="eyebrow text-mute-2">({n})</p>
              <h2 className="display mt-4 text-[clamp(2rem,4.4vw,4.2rem)]">{title}</h2>
              {body ? (
                <p className="mt-6 text-lg leading-relaxed text-ink/75">{body}</p>
              ) : (
                <div className="mt-6 rounded-md border border-dashed border-ink/40 p-4 text-sm text-ink/70">
                  <span className="eyebrow mb-1 block">Placeholder</span>
                  {hint}
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      {project.process && project.process.length > 0 && (
        <section className="bg-ink py-24 md:py-36">
          <div className="container-x">
            <SectionLabel n="04">Design process</SectionLabel>
            <ol className="mt-12 grid gap-px bg-paper/15 md:grid-cols-4">
              {project.process.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 0.06} className="bg-ink p-6 md:min-h-[16rem] md:p-8">
                  <span className="eyebrow text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-8 font-[family-name:var(--font-display)] text-2xl font-medium tracking-tight">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper/60">{s.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <section aria-label="Gallery" className="bg-ink pb-24 md:pb-36">
          <div className="container-x">
            <SectionLabel n="05" className="mb-10">
              Image & video gallery
            </SectionLabel>
            <div className="grid gap-4 md:grid-cols-6 md:gap-6">
              {project.gallery.map((m, i) => (
                <ImageReveal
                  key={i}
                  className={clsx(
                    "relative rounded-[4px]",
                    m.span === "full" ? "aspect-[16/9] md:col-span-6" : m.span === "third" ? "aspect-square md:col-span-2" : "aspect-[4/5] md:col-span-3",
                  )}
                >
                  <div className="absolute inset-0">
                    {m.src && m.kind === "video" ? (
                      <video src={m.src} poster={m.poster} controls playsInline preload="none" className="h-full w-full object-cover" />
                    ) : m.src ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={m.src} alt={m.alt} loading="lazy" className="h-full w-full object-cover" />
                    ) : (
                      <ArtCover cover={m.cover ?? project.cover} label={m.alt} className="absolute inset-0" />
                    )}
                    {m.kind === "video" && !m.src && (
                      <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold text-ink">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </span>
                    )}
                  </div>
                </ImageReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Next project */}
      <section className="border-t border-paper/10 bg-ink-2">
        <Link href={`/work/${next.slug}`} data-cursor="Next" className="group block">
          <div className="container-x flex flex-col gap-6 py-20 md:flex-row md:items-end md:justify-between md:py-28">
            <div>
              <p className="eyebrow text-mute">Next project</p>
              <p className="display mt-4 text-[clamp(2.4rem,8vw,8rem)] transition-colors duration-500 group-hover:text-gold">{next.title}</p>
            </div>
            <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full border border-paper/30 transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
              <ArrowUpRight className="h-7 w-7" />
            </span>
          </div>
        </Link>
      </section>

      {/* Related */}
      <section className="bg-ink py-24 md:py-32">
        <div className="container-x">
          <SectionLabel className="mb-10">Related projects</SectionLabel>
          <div className="grid gap-12 md:grid-cols-2 md:gap-8">
            {related.map((p, i) => (
              <ProjectCard key={p.slug} project={{ ...p, feature: "square" }} index={all.indexOf(p)} className={i === 1 ? "md:mt-24" : ""} />
            ))}
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: `${project.client} — case study`,
          about: project.summary,
          url: `${SITE_URL}/work/${project.slug}`,
          creator: { "@id": `${SITE_URL}/#organization` },
          sourceOrganization: { "@type": "Organization", name: project.client, url: project.website },
        }}
      />
    </article>
  );
}
