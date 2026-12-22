import type { ProcessStage, StudioInfo, TeamMember } from "@/lib/types";

/**
 * Studio-wide settings. When Sanity is connected these come from the
 * "Studio settings" singleton; this file is the local fallback.
 *
 * ⚠ Items marked CONFIRM are sensible defaults that Safrion must verify.
 */
export const studio: StudioInfo = {
  name: "Safrion Studio",
  legalName: "Safrion Studio",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://safrion.studio",
  statement: "Ideas into Identity. Identity into Impact.",
  supporting:
    "We build brands, craft digital experiences and create content that moves businesses forward.",
  location: "Kerala, India", // CONFIRM
  email: "hello@safrion.studio", // CONFIRM
  whatsapp: {
    display: "+91 XXXXX XXXXX", // PLACEHOLDER — add the real WhatsApp number
    number: "910000000000",
    isPlaceholder: true,
  },
  socials: [
    // PLACEHOLDER URLs — replace with Safrion's real profiles
    { label: "Instagram", href: "#" },
    { label: "Behance", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "YouTube", href: "#" },
  ],
  showreel: {
    // Placeholder reel generated for layout testing. Replace with the real showreel.
    src: "/media/showreel-placeholder.mp4",
    poster: "/media/showreel-placeholder.jpg",
  },
  clients: [
    { name: "Laser Zone Enterprise", url: "https://www.laserzone-ent.com/", industry: "Manufacturing" },
    { name: "Al Fajr Blooming Buds", url: "https://alfajrbb.com/", industry: "Early Education" },
    { name: "Blossoms MTTC", url: "https://www.blossomsmttc.com/", industry: "Teacher Training" },
    { name: "Sacon Sports Academy", url: "https://saconsportsacademy.com/", industry: "Sport & Fitness" },
    { name: "Earthi Ayurveda", url: "https://earthiayurveda.com/", industry: "Beauty & Wellness" },
  ],
};

export const processStages: ProcessStage[] = [
  {
    number: "01",
    title: "Discover",
    line: "Listen before we draw.",
    text: "Workshops, audits and conversations with your team and your customers. We map the market, the competition and the gap only you can own.",
  },
  {
    number: "02",
    title: "Define",
    line: "Find the one true idea.",
    text: "Positioning, audience and voice distilled into a clear creative brief, so every later decision has something to answer to.",
  },
  {
    number: "03",
    title: "Design",
    line: "Give the idea a face.",
    text: "Identity systems, interfaces, campaigns and content concepts, explored widely, then refined with you until they feel inevitable.",
  },
  {
    number: "04",
    title: "Develop",
    line: "Build it to last.",
    text: "Websites, guidelines, shoots and assets produced with care: fast, accessible, and easy for your team to run day to day.",
  },
  {
    number: "05",
    title: "Deliver",
    line: "Launch, then keep moving.",
    text: "Rollout, launch content and ongoing marketing. We measure what lands and keep sharpening the work after day one.",
  },
];

export const team: TeamMember[] = [
  { id: "t1", name: "Team member", role: "Founder & Creative Director", isPlaceholder: true },
  { id: "t2", name: "Team member", role: "Design Lead", isPlaceholder: true },
  { id: "t3", name: "Team member", role: "Head of Film", isPlaceholder: true },
  { id: "t4", name: "Team member", role: "Digital Marketing Lead", isPlaceholder: true },
];
