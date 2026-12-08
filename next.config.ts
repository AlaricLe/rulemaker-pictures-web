import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // next/image already serves resized variants (the srcset) per `sizes`;
    // prefer AVIF (smallest), fall back to WebP for browsers without it.
    formats: ["image/avif", "image/webp"],
    // Next 16 requires an allowlist. 60 is for the Partners wall texture,
    // which sits under an 85% overlay; 75 is the default for everything else.
    qualities: [60, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
