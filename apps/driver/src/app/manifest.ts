import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DriveHer Driver",
    short_name: "DriveHer Driver",
    description: "Go online, accept trips, get paid.",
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
