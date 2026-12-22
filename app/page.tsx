import { Hero } from "@/components/sections/Hero";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";
import { SelectedWorks } from "@/components/sections/SelectedWorks";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { ServicesAccordion } from "@/components/sections/ServicesAccordion";
import { Showreel } from "@/components/sections/Showreel";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { JournalPreview } from "@/components/sections/JournalPreview";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { getArticles, getProcess, getProjects, getServices, getStudio, getTestimonials } from "@/lib/cms";
import { JsonLd, SITE_URL } from "@/lib/seo";

export default async function HomePage() {
  const [studio, projects, services, testimonials, articles] = await Promise.all([
    getStudio(),
    getProjects(),
    getServices(),
    getTestimonials(),
    getArticles(),
  ]);

  return (
    <>
      <Hero studio={studio} />
      <ClientsMarquee clients={studio.clients} />
      <SelectedWorks projects={projects} />
      <AboutIntro />
      <ServicesAccordion services={services} />
      <Showreel src={studio.showreel.src} poster={studio.showreel.poster} isPlaceholder={studio.showreel.src?.includes("placeholder")} />
      <Process stages={getProcess()} />
      <Testimonials testimonials={testimonials} clients={studio.clients} />
      <JournalPreview articles={articles} />
      <ContactCTA studio={studio} services={services} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: studio.name,
          url: SITE_URL,
          publisher: { "@id": `${SITE_URL}/#organization` },
        }}
      />
    </>
  );
}
