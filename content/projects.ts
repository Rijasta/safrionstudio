import type { Project } from "@/lib/types";

/**
 * Portfolio. Client names, industries and locations come from each client's
 * public website. Everything Safrion-specific (scope, year, challenge,
 * strategy, process, deliverables, imagery) is a clearly labelled
 * PLACEHOLDER until the real case study material is supplied.
 *
 * Covers are generated art-direction placeholders, not project imagery.
 */

const placeholderProcess = [
  { title: "Discover", text: "Placeholder: what Safrion learned in research and workshops." },
  { title: "Define", text: "Placeholder: the positioning or creative idea that came out of it." },
  { title: "Design", text: "Placeholder: key design explorations and decisions." },
  { title: "Deliver", text: "Placeholder: what launched and how it performed." },
];

const placeholderGallery = (tone: string, accent: string, ink: "light" | "dark"): Project["gallery"] => [
  { kind: "image", alt: "Gallery image placeholder — hero visual", span: "full", cover: { tone, accent, ink, motif: "ribbon" } },
  { kind: "image", alt: "Gallery image placeholder — detail", span: "half", cover: { tone: accent, accent: tone, ink: ink === "light" ? "dark" : "light", motif: "grid" } },
  { kind: "video", alt: "Gallery video placeholder", span: "half", cover: { tone: "#1a1a19", accent, ink: "light", motif: "ribbon" } },
];

export const projects: Project[] = [
  {
    slug: "laser-zone-enterprise",
    title: "Laser Zone",
    client: "Laser Zone Enterprise",
    industry: "Manufacturing · CNC & Laser",
    location: "Kalamassery, Kerala",
    website: "https://www.laserzone-ent.com/",
    services: [],
    summary: "Precision-made metal, wood and signage for architecture, interiors and industry.",
    feature: "wide",
    cover: { tone: "#1f1f1d", accent: "#ff5b1f", ink: "light", motif: "grid" },
    overview:
      "Laser Zone Enterprise is a CNC and laser manufacturing business producing architectural and interior panels, structural steel work, signage, décor and machine parts.",
    clientInfo:
      "Based in Kalamassery, Ernakulam. Services include laser cutting, CNC routing and fabrication, along with anodizing, powder coating and wood-grain finishes.",
    process: placeholderProcess,
    deliverables: [],
    gallery: placeholderGallery("#1f1f1d", "#ff5b1f", "light"),
    isPlaceholder: true,
  },
  {
    slug: "al-fajr-blooming-buds",
    title: "Al Fajr Blooming Buds",
    client: "Al Fajr Blooming Buds Montessori Preschool",
    industry: "Early Childhood Education",
    location: "Aluva, Kerala",
    website: "https://alfajrbb.com/",
    services: [],
    summary: "A Montessori preschool for children aged two to six.",
    feature: "tall",
    cover: { tone: "#f3d9ae", accent: "#e2603a", ink: "dark", motif: "bloom" },
    overview:
      "Al Fajr Blooming Buds is a Montessori preschool in Aluva for children aged two to six, with toddler and pre-primary programmes.",
    clientInfo:
      "Alongside Montessori classes, the school offers speech and learning therapy and transport on selected routes.",
    process: placeholderProcess,
    deliverables: [],
    gallery: placeholderGallery("#f3d9ae", "#e2603a", "dark"),
    isPlaceholder: true,
  },
  {
    slug: "sacon-sports-academy",
    title: "Sacon Sports Academy",
    client: "Sacon Sports Academy",
    industry: "Sport & Fitness",
    location: "Kochi, Kerala",
    website: "https://saconsportsacademy.com/",
    services: [],
    summary: "A multi-sport academy and finishing school, part of the Sacon Group.",
    feature: "tall",
    cover: { tone: "#0e2a5e", accent: "#E2BC41", ink: "light", motif: "track" },
    overview:
      "Sacon Sports Academy is a multi-sport centre and part of the Sacon Group, established in 2015 to provide professional sports training.",
    clientInfo:
      "Located at Sacon Global Sports Park near Aluva, offering coaching, leagues, camps, aquatics, fitness classes and facility rentals.",
    process: placeholderProcess,
    deliverables: [],
    gallery: placeholderGallery("#0e2a5e", "#E2BC41", "light"),
    isPlaceholder: true,
  },
  {
    slug: "earthi-ayurveda",
    title: "Earthi",
    client: "Earthi Ayurveda",
    industry: "Beauty & Wellness · D2C",
    location: "India",
    website: "https://earthiayurveda.com/",
    services: [],
    summary: "Ayurvedic, organic skin, hair and body care sold direct to customers.",
    feature: "wide",
    cover: { tone: "#34331f", accent: "#c9a978", ink: "light", motif: "leaf" },
    overview:
      "Earthi is an Ayurvedic organic beauty brand selling skin, hair, body and bath care for men and women through its own online store.",
    clientInfo:
      "The range spans face serums, sheet masks and body lotions, sold online across India.",
    process: placeholderProcess,
    deliverables: [],
    gallery: placeholderGallery("#34331f", "#c9a978", "light"),
    isPlaceholder: true,
  },
  {
    slug: "blossoms-mttc",
    title: "Blossoms MTTC",
    client: "Blossoms Montessori Teacher Training Center",
    industry: "Education · Teacher Training",
    location: "Aluva, Kerala",
    website: "https://www.blossomsmttc.com/",
    services: [],
    summary: "An ISO 21001:2018 certified centre for Montessori teacher training.",
    feature: "square",
    cover: { tone: "#2d4a39", accent: "#f2c6cf", ink: "light", motif: "petal" },
    overview:
      "Blossoms is an ISO 21001:2018 certified institute training Montessori teachers through a seven-module programme.",
    clientInfo:
      "Modules cover Montessori theory and child psychology, practical life, sensorial work, art and craft, language, mathematics and cultural subjects.",
    process: placeholderProcess,
    deliverables: [],
    gallery: placeholderGallery("#2d4a39", "#f2c6cf", "light"),
    isPlaceholder: true,
  },
];
