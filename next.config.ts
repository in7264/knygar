import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "publiccdn.litnet.com",
      },
      {
        protocol: "https",
        hostname: "static.yakaboo.ua",
      },
      {
        protocol: "https",
        hostname:
          "knygar.60a45b992f9dc95e8b8218f5ce94bfcd.r2.cloudflarestorage.com",
      },
    ],
  },
};

export default nextConfig;
