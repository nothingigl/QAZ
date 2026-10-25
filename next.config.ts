import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: { globalNotFound: true },
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts", deviceSizes: [480, 960, 1440], imageSizes: [48, 96] },
};

export default nextConfig;
