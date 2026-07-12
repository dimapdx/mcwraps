import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Keep generated assets relative so `out/index.html` also works when opened
  // directly from a local folder, not only from a web server at the domain root.
  assetPrefix: "./",
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"]
  }
};

export default nextConfig;
