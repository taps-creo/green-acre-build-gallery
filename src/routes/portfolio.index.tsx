import { createFileRoute } from "@tanstack/react-router";
import { real } from "@/lib/site-data";
import { Container, CtaBand, PageHero, ProjectGrid } from "@/components/site/Sections";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: "Projects | Green Acre Designs" },
      { name: "description", content: "Exhibition stands and retail builds by Green Acre Designs for Gibela, NGRT, Segen, BAC, Artmar and Prinpak." },
      { property: "og:title", content: "Projects | Green Acre Designs" },
      { property: "og:description", content: "Selected exhibition stand and retail projects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: real.hall },
      { name: "twitter:image", content: real.hall },
    ],
  }),
  component: () => (
    <>
      <PageHero label="Portfolio" title="Projects" image={real.hall} intro="A selection of stands and spaces we've designed, built and installed." />
      <section className="bg-background py-24 text-foreground"><Container><ProjectGrid /></Container></section>
      <CtaBand />
    </>
  ),
});
