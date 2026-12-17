import type { NextConfig } from "next";

// /iconfirm only on the IIT server. Vercel test site and local dev use the domain root.
const basePath =
  process.env.VERCEL === "1"
    ? ""
    : process.env.NODE_ENV === "production"
      ? "/iconfirm"
      : "";

const nextConfig: NextConfig = {
  ...(basePath ? { basePath } : {}),
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
