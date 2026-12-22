import type { NextConfig } from "next";

/**
 * STATIC_EXPORT=1 produces a fully static site in /out (any static host).
 * Without it, the site runs as a normal Next.js app (Vercel recommended),
 * which also enables on-demand revalidation from Sanity.
 */
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isExport ? { output: "export", trailingSlash: true } : {}),
  images: {
    unoptimized: isExport,
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
};

export default nextConfig;
