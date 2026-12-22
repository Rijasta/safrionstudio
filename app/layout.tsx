import type { Metadata, Viewport } from "next";
import "@fontsource/unbounded/400.css";
import "@fontsource/unbounded/500.css";
import "@fontsource/unbounded/600.css";
import "@fontsource/unbounded/700.css";
import "@fontsource/poppins/300.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Cursor } from "@/components/layout/Cursor";
import { getServices, getStudio } from "@/lib/cms";
import { JsonLd, SITE_URL, organizationSchema, pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta({
    description:
      "Safrion Studio is an independent creative studio combining strategy, design, technology and storytelling to build brands and digital experiences.",
  }),
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
};

export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [studio, services] = await Promise.all([getStudio(), getServices()]);
  return (
    <html lang="en">
      <body className="bg-ink text-paper">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-gold px-4 py-2 text-sm font-medium text-ink transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Cursor />
        <Header studio={studio} />
        <main id="main">{children}</main>
        <Footer studio={studio} services={services} />
        <JsonLd data={organizationSchema()} />
      </body>
    </html>
  );
}
