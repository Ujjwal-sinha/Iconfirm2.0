import type { NextConfig } from "next";

const basePath = process.env.NODE_ENV === "production" ? "/iconfirm" : "";

const nextConfig: NextConfig = {
  // Production only: https://iitrpr.ac.in/iconfirm
  ...(basePath ? { basePath } : {}),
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
