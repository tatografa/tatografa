import type { MetadataRoute } from "next";

/**
 * Manifest do PWA, pela convenção do Next 16 (`app/manifest.ts`).
 *
 * `start_url` é `/app` (o feed) e não `/`: a raiz é a landing, e quem instala
 * na tela inicial quer abrir direto na rede.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Reps Club",
    short_name: "Reps Club",
    description:
      "Registre o treino, pontue a cada dia e desafie a sua turma.",
    start_url: "/app",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    lang: "pt-BR",
    dir: "ltr",
    categories: ["health", "fitness", "sports"],
    icons: [
      { src: "/icone-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icone-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: "/icone-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
