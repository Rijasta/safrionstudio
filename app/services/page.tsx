import { PageHero } from "@/components/ui/PageHero";
import { ServicesAccordion } from "@/components/sections/ServicesAccordion";
import { Process } from "@/components/sections/Process";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { getProcess, getServices, getStudio } from "@/lib/cms";
import { JsonLd, SITE_URL, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services",
  description:
    "Branding & strategy, web design & development, digital marketing, content creation and film & video production, all under one roof.",
  path: "/services",
});

export default async function ServicesPage() {
  const [services, studio] = await Promise.all([getServices(), getStudio()]);
  return (
    <>
      <PageHero
        label="Services"
        lines={[<>Strategy.</>, <>Design.</>, <span key="s" className="text-gold">Story.</span>]}
        intro="Five disciplines, one team. Pick a single service or bring us the whole brand. Either way, everything we make speaks with one voice."
      />
      <ServicesAccordion services={services} showHeader={false} />
      <Process stages={getProcess()} />
      <ContactCTA studio={studio} services={services} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Service",
              name: s.title,
              description: s.short,
              provider: { "@id": `${SITE_URL}/#organization` },
              url: `${SITE_URL}/services#${s.slug}`,
            },
          })),
        }}
      />
    </>
  );
}
