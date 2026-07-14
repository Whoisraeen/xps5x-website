import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

/**
 * Static export for GitHub Pages at https://whoisraeen.github.io/xps5x-website/
 * basePath/assetPrefix are only applied for production builds so `next dev`
 * keeps serving from the root.
 */
const nextConfig: NextConfig = {
  output: "export",
  basePath: isProd ? "/xps5x-website" : "",
  assetPrefix: isProd ? "/xps5x-website/" : "",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
