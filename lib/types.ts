/** Shared content types. Mirror the Sanity schemas in /studio/schemaTypes. */

export type CoverMotif = "grid" | "bloom" | "petal" | "track" | "leaf" | "ribbon";

export type Cover = {
  /** Background colour of the generated cover */
  tone: string;
  /** Accent colour of the generated cover */
  accent: string;
  /** Light or dark text on top of the cover */
  ink: "light" | "dark";
  motif: CoverMotif;
  /** Real image (Sanity asset URL or /public path). Overrides the generated cover. */
  image?: string;
  /** Short muted loop shown on hover */
  previewVideo?: string;
};

export type MediaItem = {
  kind: "image" | "video";
  src?: string;
  poster?: string;
  alt: string;
  /** Layout hint inside the gallery grid */
  span?: "full" | "half" | "third";
  cover?: Cover;
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  location?: string;
  website?: string;
  /** Services delivered. Empty until confirmed. */
  services: string[];
  year?: string;
  summary: string;
  cover: Cover;
  /** Card size on the homepage grid */
  feature?: "wide" | "tall" | "square";
  overview: string;
  clientInfo: string;
  challenge?: string;
  strategy?: string;
  process?: { title: string; text: string }[];
  deliverables?: string[];
  gallery?: MediaItem[];
  /** True while the case study copy is still placeholder content */
  isPlaceholder?: boolean;
};

export type Service = {
  number: string;
  slug: string;
  title: string;
  short: string;
  overview: string;
  subservices: string[];
  cover: Cover;
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  videoUrl?: string;
  poster?: string;
  isPlaceholder?: boolean;
};

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Branding" | "Digital Marketing" | "Process" | "Studio";
  date: string; // ISO
  readingTime: number;
  author: string;
  cover: Cover;
  body: ArticleBlock[];
  isSample?: boolean;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  photo?: string;
  isPlaceholder?: boolean;
};

export type ProcessStage = {
  number: string;
  title: string;
  line: string;
  text: string;
};

export type StudioInfo = {
  name: string;
  legalName: string;
  url: string;
  statement: string;
  supporting: string;
  location: string;
  email: string;
  whatsapp: { display: string; number: string; isPlaceholder?: boolean };
  socials: { label: string; href: string }[];
  showreel: { src?: string; poster?: string };
  heroVideo?: string;
  clients: { name: string; url: string; industry: string }[];
};
