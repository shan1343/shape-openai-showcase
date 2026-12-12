import type { NextConfig } from "next";
import { BASE } from "./src/lib/base-path";

const nextConfig: NextConfig = {
  output: "export",
  basePath: BASE,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
