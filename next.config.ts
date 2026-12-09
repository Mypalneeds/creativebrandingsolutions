import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain HTML/CSS/JS site to ./out
// that can be hosted anywhere (Netlify, Vercel, cPanel, S3).
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true }, // photos are pre-optimised WebP in /public/images
  reactStrictMode: true,
};

export default config;
