import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "publiccdn.litnet.com",
      },
    ],
  },
};

export default nextConfig;
