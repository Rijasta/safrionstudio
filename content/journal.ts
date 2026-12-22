import type { Article, Testimonial } from "@/lib/types";

/**
 * Sample journal articles written for launch. Edit or replace them in the CMS.
 * Dates are placeholders. Set real publish dates when they go live.
 */
export const articles: Article[] = [
  {
    slug: "a-logo-is-not-a-brand",
    title: "A logo is not a brand. Here's what is.",
    excerpt:
      "Why businesses that start with the logo often end up redesigning it, and what to settle first.",
    category: "Branding",
    date: "2026-11-24",
    readingTime: 4,
    author: "Safrion Studio",
    cover: { tone: "#E2BC41", accent: "#111111", ink: "dark", motif: "ribbon" },
    isSample: true,
    body: [
      { type: "p", text: "Most brand projects begin with the same request: we need a new logo. It's an understandable place to start. The logo is the most visible part of a brand. But it's also the last thing that should be decided." },
      { type: "h2", text: "The logo is a container" },
      { type: "p", text: "A logo carries meaning, but it doesn't create it. People fill it with meaning through every experience they have with your business: the way your staff answer the phone, the speed of your website, the tone of your posts, the quality of what you deliver." },
      { type: "quote", text: "A brand is what people say about you when you're not in the room. The logo just reminds them to say it." },
      { type: "h2", text: "Settle these three things first" },
      { type: "p", text: "Who exactly are you for? What do you do better than anyone else for those people? And how do you want them to feel when they deal with you? When those answers are clear, design decisions get easier, faster and far more likely to last." },
      { type: "p", text: "Only then do we draw. The result is an identity that does more than look good. It explains the business at a glance." },
    ],
  },
  {
    slug: "social-media-consistency-beats-virality",
    title: "Consistency beats virality on social media",
    excerpt:
      "A single viral post rarely changes a business. A steady, recognisable presence almost always does.",
    category: "Digital Marketing",
    date: "2026-11-10",
    readingTime: 5,
    author: "Safrion Studio",
    cover: { tone: "#1c1c1b", accent: "#E2BC41", ink: "light", motif: "track" },
    isSample: true,
    body: [
      { type: "p", text: "Every brand wants a post that blows up. But chasing virality usually means chasing trends that have nothing to do with your business, and the attention fades as fast as it arrived." },
      { type: "h2", text: "Recognition compounds" },
      { type: "p", text: "When your feed has a consistent look, voice and rhythm, people start recognising your content before they read your name. That recognition builds trust, and trust is what turns followers into customers." },
      { type: "quote", text: "Show up the same way, often enough, and people start to expect you." },
      { type: "h2", text: "Build a system, not a stream of posts" },
      { type: "p", text: "Define three to five content pillars, design a set of templates that make your brand obvious, and plan a calendar you can sustain. Then measure what resonates and do more of it." },
    ],
  },
  {
    slug: "inside-our-five-stage-process",
    title: "Discover to Deliver: inside our five-stage process",
    excerpt:
      "How we take a project from first conversation to launch without losing the idea along the way.",
    category: "Process",
    date: "2026-10-27",
    readingTime: 6,
    author: "Safrion Studio",
    cover: { tone: "#f2f0ea", accent: "#111111", ink: "dark", motif: "grid" },
    isSample: true,
    body: [
      { type: "p", text: "Good ideas are easy to lose. They get diluted in feedback rounds, compromised in production, or forgotten by launch day. Our process is designed to protect the idea at every step." },
      { type: "h2", text: "Discover and Define" },
      { type: "p", text: "We begin by listening to your team, your customers and the market. That research becomes a single, sharp creative brief that everyone agrees on before any design begins." },
      { type: "h2", text: "Design and Develop" },
      { type: "p", text: "We explore widely, then commit. Concepts are shared early, refined together and built with the same care, whether that's a website, a shoot or a brand guideline." },
      { type: "quote", text: "The brief is the contract with the idea. Every decision answers to it." },
      { type: "h2", text: "Deliver, then keep going" },
      { type: "p", text: "Launch is a beginning. We roll out, measure what lands and keep refining, so the work gets stronger after day one." },
    ],
  },
];

/**
 * Testimonials: PLACEHOLDERS ONLY. No quotes are attributed to real clients
 * until Safrion supplies approved wording.
 */
export const testimonials: Testimonial[] = [
  {
    id: "placeholder-1",
    quote: "Client testimonial placeholder. Add an approved quote from a Safrion client in the CMS.",
    name: "Client name",
    role: "Role",
    company: "Company",
    isPlaceholder: true,
  },
  {
    id: "placeholder-2",
    quote: "Video testimonial placeholder. Upload a client video and poster frame to show it here.",
    name: "Client name",
    role: "Role",
    company: "Company",
    videoUrl: "",
    isPlaceholder: true,
  },
  {
    id: "placeholder-3",
    quote: "Client testimonial placeholder. Short, specific quotes about outcomes work best.",
    name: "Client name",
    role: "Role",
    company: "Company",
    isPlaceholder: true,
  },
];
