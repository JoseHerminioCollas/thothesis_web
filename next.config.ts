import type { NextConfig } from "next";

// Phase 1 is hosted on GitHub Pages, which serves files only: `next build`
// writes the whole site to `out/`. Features that need a server fail the build.
const nextConfig: NextConfig = {
  output: "export",
  // /contact becomes contact/index.html, which GitHub Pages serves.
  trailingSlash: true,
};

export default nextConfig;
