import { createFileRoute } from "@tanstack/react-router";
import { Container, CtaBand, ProjectGrid, SectionLabel } from "@/components/site/Sections";

export const Route = createFileRoute("/portfolio/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Projects | Green Acre Designs" },
      {
        name: "description",
        content:
          "Explore Green Acre Designs exhibition stands for Gibela | NGRT | Segen Solar | BAC | Artmar | Stralt and Vogelsang with project details and galleries.",
      },
      { property: "og:title", content: "Projects | Green Acre Designs" },
      {
        property: "og:description",
        content:
          "Real exhibition builds from rail and solar energy to cooling | interiors and mining. Explore each stand and its project details.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <>
      <section className="bg-background pb-16 pt-36 text-foreground md:pb-20 md:pt-44">
        <Container>
          <SectionLabel n="GA">Selected work</SectionLabel>
          <div className="mt-8 grid gap-8 border-b border-border pb-10 md:grid-cols-2 md:items-end">
            <h1 className="text-7xl md:text-8xl lg:text-9xl">
              Our <em className="text-accent-text">Projects.</em>
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground md:justify-self-end md:text-lg">
              Exhibition stands built around each client's brand | products and audience. Explore
              the finished spaces and the details behind each build.
            </p>
          </div>
        </Container>
      </section>
      <section className="bg-background pb-24 text-foreground md:pb-32">
        <Container>
          <ProjectGrid />
        </Container>
      </section>
      <CtaBand />
    </>
  ),
});
