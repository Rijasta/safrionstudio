# Safrion Studio — website

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger · Framer Motion · Lenis · Lucide · Sanity CMS

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (Vercel / Node)
npm run export       # fully static site in /out (any static host)
```

The site runs with **no CMS connected**: content falls back to the files in `/content`. Add Sanity credentials to `.env.local` (see `.env.example`) and the same pages read from Sanity instead.

---

## Before launch: placeholders to replace

Everything below is deliberately marked on the page as a placeholder so nothing is mistaken for real work.

| What | Where | Status |
|---|---|---|
| Project imagery | `content/projects.ts` → `cover.image`, `gallery[]` (or Sanity) | Generated art-direction placeholders, labelled "Placeholder visual" |
| Case study copy: scope, year, challenge, strategy, process, deliverables | `content/projects.ts` / Sanity "Projects" | Empty / labelled placeholder. Client names, industries and locations are taken from each client's public website |
| Testimonials | `content/journal.ts` → `testimonials` / Sanity | Placeholder text only. **No quotes are attributed to real clients.** Sanity only publishes testimonials marked "Client approved" |
| Showreel | `public/media/showreel-placeholder.mp4` → `content/studio.ts` → `showreel` | Generated placeholder clip |
| Hero video (optional) | `studio.heroVideo` | Not set: the hero uses a generated backdrop that draws the SR monogram |
| WhatsApp number | `content/studio.ts` → `whatsapp` | `+91 XXXXX XXXXX` |
| Email | `content/studio.ts` → `email` | `hello@safrion.studio`: confirm |
| Location | `content/studio.ts` → `location` | "Kerala, India": confirm |
| Social links | `content/studio.ts` → `socials` | `#` |
| Team | `content/studio.ts` → `team` | Placeholder profiles |
| Journal | `content/journal.ts` | Three sample articles written for launch, marked "Sample". Set real dates or replace |
| Budget bands in the form | `components/sections/ContactForm.tsx` → `BUDGETS` | INR bands: confirm |

## Enquiry form

Set `NEXT_PUBLIC_FORM_ENDPOINT` to a form backend (Formspree, Basin, Getform, or your own API). The form POSTs JSON: `{ name, email, company, services[], budget, message }`. Without an endpoint, submitting opens a pre-filled email to the studio address. It has client-side validation and a honeypot field.

## Project structure

```
app/                    routes (App Router)
  page.tsx              homepage: composes the section components
  work/ · work/[slug]   portfolio index + case studies (static params)
  services/ about/ journal/ journal/[slug] contact/
  template.tsx          page transition (gold → ink curtain)
  sitemap.ts robots.ts  SEO
components/
  layout/               Header, MenuOverlay, Footer, SmoothScroll (Lenis), Cursor
  sections/             one file per homepage section
  work/ journal/        cards and the work index
  ui/                   Button, Logo (vector SR mark), ArtCover, SplitReveal, PageHero
content/                local content (fallback when Sanity is not connected)
lib/
  cms.ts                the only place pages get content from (Sanity → local fallback)
  types.ts              content types, mirrored by the Sanity schemas
  seo.tsx               metadata helper, Organization schema, JSON-LD
  motion.ts             GSAP/ScrollTrigger registration, shared Lenis instance
studio/                 Sanity Studio (separate package)
public/                 logo, favicon, OG image, media
```

## Design tokens

Defined once in `app/globals.css` (`@theme`): `ink #111111`, `paper #F2F0EA`, `gold #E2BC41` (accent), plus charcoal/mute greys and `bronze #C9A978` (from the logo). Headings use **Unbounded**, body **Poppins**, self-hosted via Fontsource (no Google Fonts request at runtime). Utilities: `container-x`, `display`, `eyebrow`.

The logo in `components/ui/Logo.tsx` is a vector trace of the supplied SR monogram (within 1% of the original's pixels). It inherits `currentColor`; `<LogoMark gold />` renders the original gold gradient. `public/safrion-mark-gold.svg` is the standalone gold asset.

## Motion

- **Lenis** smooth scroll, driven by the GSAP ticker so ScrollTrigger stays in sync.
- **GSAP ScrollTrigger**: masked line/word reveals (`SplitReveal`), clip-path image reveals with light parallax (`ImageReveal`), hero scroll-out, showreel frame expanding to full bleed, and the **pinned horizontal Process timeline** (desktop) / vertical fill line (mobile).
- **Framer Motion**: menu overlay, services accordion, testimonials, page transitions.
- Custom cursor only on fine pointers (`hover: hover`), with contextual labels via `data-cursor="View"`.
- `prefers-reduced-motion` disables Lenis, GSAP reveals and CSS animation. Content is fully readable without JavaScript.

The header samples the section beneath it (`data-theme="light" | "gold"`) and switches to dark ink on light backgrounds.

## Sanity CMS

```bash
cd studio
npm install
SANITY_STUDIO_PROJECT_ID=xxxx npm run dev     # http://localhost:3333
```

Document types: **Projects**, **Services**, **Testimonials**, **Journal articles**, **Team members**, and a **Studio settings** singleton (statement, contact details, socials, showreel, hero video, client list). Every content type has a matching TypeScript type in `lib/types.ts`, and the GROQ queries in `lib/cms.ts` project Sanity documents into exactly those shapes, so components never change when content moves to the CMS.

To go live with the CMS: create a Sanity project, copy the project ID into `.env.local` (`NEXT_PUBLIC_SANITY_PROJECT_ID`), deploy the studio (`npm run deploy` in `/studio`), and add your site URL to the project's CORS origins. On Vercel, pages revalidate every 60 seconds; add a Sanity webhook that calls `revalidateTag("sanity")` for instant updates.

## SEO & performance

- Per-page `metadata` with canonical URLs, Open Graph and Twitter cards (`lib/seo.tsx`); 1200×630 OG image at `public/og.png`.
- JSON-LD: Organization (site-wide), WebSite, Service list, CreativeWork (case studies), BlogPosting (articles).
- `sitemap.xml` and `robots.txt` generated at build.
- Every route is statically generated. Videos use `preload="metadata"`/`"none"` and pause off-screen; images lazy-load.
- Semantic landmarks, skip link, visible focus rings, `aria-expanded` on accordion and menu, Escape closes the menu, labelled video controls.

## Deploy

**Vercel (recommended):** import the repo, set the env vars, deploy.
**Static hosting:** `npm run export` and upload `/out`.
