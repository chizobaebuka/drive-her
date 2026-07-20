import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DriveHer",
    short_name: "DriveHer",
    description: "Women-driver-first ride-hailing in Asaba & Warri.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B3D2E",
    theme_color: "#0B3D2E",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
