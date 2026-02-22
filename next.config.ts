import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/wan-karte",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
