import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const isStaticExport = process.env.NEXT_OUTPUT === "export";

const nextConfig: NextConfig = {
  output: isStaticExport ? "export" : undefined,
  trailingSlash: isStaticExport,
  basePath: isStaticExport ? basePath : undefined,
  assetPrefix: isStaticExport && basePath ? basePath : undefined,
  images: {
    unoptimized: isStaticExport,
  },
};

export default nextConfig;
