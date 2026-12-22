/**
 * Content access layer.
 *
 * Every page reads content through these functions, never from component
 * code. When NEXT_PUBLIC_SANITY_PROJECT_ID is set, content is fetched from
 * Sanity (see /studio for the schemas). Otherwise the local files in
 * /content are used, so the site always builds and runs.
 */
import { createClient, type SanityClient } from "@sanity/client";
import { projects as localProjects } from "@/content/projects";
import { services as localServices } from "@/content/services";
import { articles as localArticles, testimonials as localTestimonials } from "@/content/journal";
import { studio as localStudio, processStages, team as localTeam } from "@/content/studio";
import type { Article, Project, Service, StudioInfo, TeamMember, Testimonial } from "./types";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;

let client: SanityClient | null = null;
if (projectId) {
  client = createClient({
    projectId,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01",
    useCdn: true,
  });
}

export const isCmsConnected = Boolean(client);

async function fromCms<T>(query: string, fallback: T, params: Record<string, unknown> = {}): Promise<T> {
  if (!client) return fallback;
  try {
    const data = await client.fetch<T>(query, params, { next: { revalidate: 60, tags: ["sanity"] } } as never);
    if (data == null || (Array.isArray(data) && data.length === 0)) return fallback;
    return data;
  } catch (err) {
    console.warn("[cms] Falling back to local content:", (err as Error).message);
    return fallback;
  }
}

/* GROQ projections keep Sanity output in the same shape as the local types. */
const coverProjection = `cover{ tone, accent, ink, motif, "image": image.asset->url, "previewVideo": previewVideo.asset->url }`;

const projectProjection = `{
  "slug": slug.current, title, client, industry, location, website, services, year,
  summary, feature, overview, clientInfo, challenge, strategy, process, deliverables,
  isPlaceholder, ${coverProjection},
  gallery[]{ kind, alt, span, "src": coalesce(image.asset->url, video.asset->url), "poster": poster.asset->url }
}`;

export async function getProjects(): Promise<Project[]> {
  return fromCms(`*[_type == "project"] | order(orderRank asc) ${projectProjection}`, localProjects);
}

export async function getProject(slug: string): Promise<Project | undefined> {
  const all = await getProjects();
  return all.find((p) => p.slug === slug);
}

export async function getServices(): Promise<Service[]> {
  return fromCms(
    `*[_type == "service"] | order(number asc){ number, "slug": slug.current, title, short, overview, subservices, ${coverProjection} }`,
    localServices,
  );
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return fromCms(
    `*[_type == "testimonial" && (approved == true || isPlaceholder == true)]{ "id": _id, quote, name, role, company, "videoUrl": video.asset->url, "poster": poster.asset->url, isPlaceholder }`,
    localTestimonials,
  );
}

export async function getArticles(): Promise<Article[]> {
  const list = await fromCms(
    `*[_type == "article"] | order(date desc){ "slug": slug.current, title, excerpt, category, date, readingTime, author, ${coverProjection}, body, isSample }`,
    localArticles,
  );
  return [...list].sort((a, b) => b.date.localeCompare(a.date));
}

export async function getArticle(slug: string): Promise<Article | undefined> {
  const all = await getArticles();
  return all.find((a) => a.slug === slug);
}

export async function getTeam(): Promise<TeamMember[]> {
  return fromCms(`*[_type == "teamMember"] | order(order asc){ "id": _id, name, role, "photo": photo.asset->url, isPlaceholder }`, localTeam);
}

export async function getStudio(): Promise<StudioInfo> {
  const remote = await fromCms<Partial<StudioInfo> | null>(`*[_type == "studioSettings"][0]`, null);
  return remote ? { ...localStudio, ...remote } : localStudio;
}

export function getProcess() {
  return processStages;
}
