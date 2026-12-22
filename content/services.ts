import type { Service } from "@/lib/types";

export const services: Service[] = [
  {
    number: "01",
    slug: "branding-strategy",
    title: "Branding & Strategy",
    short: "Positioning, naming and identity systems that make a business instantly recognisable.",
    overview:
      "A brand is the promise people remember after the ad is gone. We start with strategy: who you serve, what you stand for and why it matters. Then we turn that into a complete identity, from logo and type to tone of voice and guidelines your whole team can use.",
    subservices: [
      "Brand strategy & positioning",
      "Naming & verbal identity",
      "Logo & visual identity",
      "Brand guidelines",
      "Packaging & print",
      "Rebrands & brand refreshes",
    ],
    cover: { tone: "#E2BC41", accent: "#111111", ink: "dark", motif: "ribbon" },
  },
  {
    number: "02",
    slug: "web-design-development",
    title: "Web Design & Development",
    short: "Websites and digital products that look sharp, load fast and convert.",
    overview:
      "Your website is your hardest-working salesperson. We design and build sites that tell your story clearly, feel good to use on any screen, and turn visitors into enquiries. Everything is built for speed, search and easy editing.",
    subservices: [
      "UI/UX design",
      "Website design",
      "Next.js & headless CMS development",
      "E-commerce",
      "Landing pages",
      "SEO & performance",
    ],
    cover: { tone: "#1c1c1b", accent: "#E2BC41", ink: "light", motif: "grid" },
  },
  {
    number: "03",
    slug: "digital-marketing",
    title: "Digital Marketing",
    short: "Campaigns and social media that find the right people and keep them coming back.",
    overview:
      "Great work deserves an audience. We plan and run performance campaigns and always-on social media that build awareness, grow communities and drive measurable results, with clear reporting so you always know what is working.",
    subservices: [
      "Social media management",
      "Paid social & search",
      "Content strategy",
      "Campaign planning",
      "Influencer collaborations",
      "Analytics & reporting",
    ],
    cover: { tone: "#f2f0ea", accent: "#111111", ink: "dark", motif: "track" },
  },
  {
    number: "04",
    slug: "content-creation",
    title: "Content Creation",
    short: "Photography, design and copy that keep your brand looking its best every day.",
    overview:
      "Consistency is what turns a logo into a brand. Our content team produces photography, social design and copy in your brand's voice, so every post, page and print piece feels like it came from the same place.",
    subservices: [
      "Product & brand photography",
      "Social media design",
      "Copywriting",
      "Motion graphics",
      "Creative campaigns",
      "Content calendars",
    ],
    cover: { tone: "#c9a978", accent: "#111111", ink: "dark", motif: "petal" },
  },
  {
    number: "05",
    slug: "film-video-production",
    title: "Film & Video Production",
    short: "Brand films, ads and reels, from first idea to final grade.",
    overview:
      "Video is where people feel a brand. We handle the whole production, including concept, script, shoot, edit, motion and colour, to make films that stop the scroll and stay with the audience long after.",
    subservices: [
      "Brand films",
      "Commercials & ads",
      "Reels & short-form",
      "Corporate & testimonial films",
      "Motion graphics & animation",
      "Post-production & colour",
    ],
    cover: { tone: "#111111", accent: "#E2BC41", ink: "light", motif: "ribbon" },
  },
];
