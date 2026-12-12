import { asset } from "@/lib/base-path";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: asset("/"), name: "SHAPE · SNU Physical AI Club", short_name: "SHAPE",
    description: "서울대학교 Physical AI 동아리 SHAPE", start_url: asset("/"), scope: asset("/"), display: "standalone", display_override: ["standalone", "minimal-ui"],
    background_color: "#ffffff", theme_color: "#ffffff", lang: "ko", orientation: "portrait-primary",
    icons: [
      { src: asset("/icon-192.png"), sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: asset("/icon-512.png"), sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
