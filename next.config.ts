import type { NextConfig } from "next";

/*
 * Static export: `next build` writes a plain HTML/CSS/JS site to `out/`,
 * which Netlify serves (see netlify.toml). Cache Components and Partial
 * Prefetching are not supported with static export, so they stay off.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    // Images in public/img are already resized and compressed to WebP.
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
