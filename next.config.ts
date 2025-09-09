import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "themetechmount.com",
      },

      {
        protocol: "https",
        hostname: "villaqrmenu.b-cdn.net",
      },
    ],
  },
};

export default nextConfig;
