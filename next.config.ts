import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root,
  },
  experimental: {
    optimizePackageImports: ["motion"],
  },
  images: {
    // Cloudflare Free plan: optimized images go through the Worker
    // (/_next/image), and each one counts toward the 100k requests/day limit.
    // Serve files from public/ as static assets instead; keep them pre-sized.
    unoptimized: true,
  },
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      {
        source: "/tr/blog/tabu-nasil-oynanir",
        destination: "/tr/blog/yasakli-kelimeler-nasil-oynanir",
        permanent: true,
      },
      {
        source: "/en/blog/how-to-play-charades-heads-up",
        destination: "/en/blog/how-to-play-heads-up",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
