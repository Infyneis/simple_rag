import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
  webpack: (config) => {
    // Handle canvas for pdf-parse
    config.resolve.alias.canvas = false;
    return config;
  },
};

export default nextConfig;
