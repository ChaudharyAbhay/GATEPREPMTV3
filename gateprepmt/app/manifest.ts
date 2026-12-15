import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GATEPrepMT — GATE Metallurgical Engineering CBT",
    short_name: "GATEPrepMT",
    description:
      "Previous-year GATE MT papers (2007–2026), searchable PYQ bank, and 300 realistic CBT mock tests with offline support.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0e14",
    theme_color: "#1d4ed8",
    orientation: "any",
    categories: ["education"],
    icons: [
      {
        src: "/pwa-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/pwa-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/pwa-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
