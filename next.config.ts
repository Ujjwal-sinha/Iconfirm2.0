import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // https://iitrpr.ac.in/iconfirm
  basePath: "/iconfirm",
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
