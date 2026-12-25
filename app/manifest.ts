import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Farid Firdaus | Software Engineer & Application Security",
    short_name: "Farid Firdaus",
    description:
      "Portfolio of Farid Firdaus: backend engineering, production SaaS, systems, and application security.",
    start_url: "/",
    display: "standalone",
    background_color: "#E5E4E3",
    theme_color: "#E5E4E3",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
