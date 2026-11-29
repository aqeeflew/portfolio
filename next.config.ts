import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // static site in /out — deploys to Cloudflare Pages
  images: { unoptimized: true },
};

export default nextConfig;
