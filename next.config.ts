import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Optimizations for faster loading */
  images: {
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
  },
  compress: true,
  productionBrowserSourceMaps: false,
  experimental: {
    optimizePackageImports: ["framer-motion"],
  },
};

export default nextConfig;
