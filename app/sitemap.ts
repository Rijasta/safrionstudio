import type { MetadataRoute } from "next";
import { getArticles, getProjects } from "@/lib/cms";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, articles] = await Promise.all([getProjects(), getArticles()]);
  const now = new Date();
  const pages = ["", "/work", "/services", "/about", "/journal", "/contact"].map((p) => ({
    url: `${SITE_URL}${p}/`.replace(/\/\/$/, "/"),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  return [
    ...pages,
    ...projects.map((p) => ({ url: `${SITE_URL}/work/${p.slug}/`, lastModified: now, priority: 0.7 })),
    ...articles.map((a) => ({ url: `${SITE_URL}/journal/${a.slug}/`, lastModified: new Date(a.date), priority: 0.6 })),
  ];
}
