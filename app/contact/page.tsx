import { ContactCTA } from "@/components/sections/ContactCTA";
import { getServices, getStudio } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact",
  description: "Start a project with Safrion Studio. Tell us about your brand, website, campaign or film.",
  path: "/contact",
});

export default async function ContactPage() {
  const [studio, services] = await Promise.all([getStudio(), getServices()]);
  return (
    <div data-theme="gold" className="bg-gold pt-[var(--header-h)]">
      <ContactCTA studio={studio} services={services} headingLevel="h1" />
    </div>
  );
}
