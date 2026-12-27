import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: import.meta.dirname,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/ai-overviews-a-ich-dopad-na-seo-v-roku-2026-kompletny-sprievodca",
        destination: "/ai-overviews-kompletny-sprievodca",
        permanent: true,
      },
      {
        source: "/trendy-onlinemarketing-2024",
        destination: "/najvacsie-novinky-v-online-marketingu-jul-september-2026-google-ads-meta-seo-ai-a-tiktok",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
