import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/shipyard-project",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;