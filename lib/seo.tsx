import type { Metadata } from "next";
import { studio } from "@/content/studio";

export const SITE_URL = studio.url.replace(/\/$/, "");

/** Consistent per-page metadata with Open Graph + Twitter cards. */
export function pageMeta({
  title,
  description,
  path = "/",
  image = "/og.png",
  type = "website",
}: {
  title?: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = title ? `${title} — Safrion Studio` : "Safrion Studio — Branding, Digital & Film";
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: `${SITE_URL}${path}`,
      siteName: "Safrion Studio",
      type,
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
      locale: "en_IN",
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: studio.name,
    url: SITE_URL,
    logo: `${SITE_URL}/safrion-mark-gold.svg`,
    slogan: studio.statement,
    description: studio.supporting,
    email: studio.email,
    address: { "@type": "PostalAddress", addressRegion: "Kerala", addressCountry: "IN" },
    sameAs: studio.socials.map((s) => s.href).filter((h) => h.startsWith("http")),
    knowsAbout: [
      "Branding",
      "Brand Strategy",
      "UI/UX Design",
      "Website Design",
      "Web Development",
      "Digital Marketing",
      "Social Media Management",
      "Content Creation",
      "Photography",
      "Video Production",
      "Motion Graphics",
    ],
  };
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
