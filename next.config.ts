import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves static files only — no Node server, so pre-render everything.
  output: "export",
  // The Next.js image optimizer needs a server; ship the originals instead.
  images: { unoptimized: true },
  // Emit /about/index.html rather than /about.html so Pages resolves clean URLs.
  trailingSlash: true,
};

export default nextConfig;
