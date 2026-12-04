import { createFileRoute } from "@tanstack/react-router";
import { NeonLanding } from "@/components/NeonLanding";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CREA CON IA — Imágenes para Sublimación, DTF y Serigrafía con IA" },
      {
        name: "description",
        content:
          "Descubre cómo combinar creatividad e inteligencia artificial para desarrollar imágenes destinadas a sublimación, DTF y serigrafía.",
      },
    ],
  }),
  component: NeonLanding,
});
