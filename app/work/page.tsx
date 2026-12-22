import { PageHero } from "@/components/ui/PageHero";
import { WorkIndex } from "@/components/work/WorkIndex";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { getProjects, getServices, getStudio } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Work",
  description: "Selected branding, web, marketing and film projects by Safrion Studio.",
  path: "/work",
});

export default async function WorkPage() {
  const [projects, studio, services] = await Promise.all([getProjects(), getStudio(), getServices()]);
  return (
    <>
      <PageHero
        label="Work"
        lines={[<>Selected</>, <span key="w" className="text-gold">Work</span>]}
        intro="A growing body of work across manufacturing, education, sport and wellness. Case studies are being finalised; visuals shown are placeholders."
      />
      <WorkIndex projects={projects} />
      <ContactCTA studio={studio} services={services} />
    </>
  );
}
