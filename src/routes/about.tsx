import { createFileRoute } from "@tanstack/react-router";
import aboutHero from "@/assets/about-hero.jpg";
import { Handshake, Leaf, Ruler, MapPin } from "lucide-react";
import { contact, exhibitions, mood } from "@/lib/site-data";
import { Reveal } from "@/components/site/motion";
import { Container, CtaBand, PageHero } from "@/components/site/Sections";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "About Us | Green Acre Designs" },
      {
        name: "description",
        content:
          "Green Acre Designs creates exhibition stands | stages and interiors with exhibition support across South Africa.",
      },
      { property: "og:title", content: "About Green Acre Designs" },
      {
        property: "og:description",
        content:
          "Exhibition stand design and delivery across South Africa from mining and energy to travel and healthcare.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const values = [
  {
    I: Leaf,
    t: "Sustainability",
    d: "Responsible material sourcing | reusable systems and builds designed to live more than one show.",
  },
  {
    I: Handshake,
    t: "Collaboration",
    d: "We work as an extension of your team. Open | responsive and invested in your result.",
  },
  {
    I: Ruler,
    t: "Craft",
    d: "Furniture-grade finishes | precise engineering and an obsession with the details visitors touch.",
  },
];

function ExhibitionCoverage() {
  return (
    <ul className="mt-14 grid gap-x-16 md:grid-cols-2">
      {exhibitions.map((exhibition) => (
        <li key={exhibition.name} className="border-t border-border py-8">
          <Reveal>
            <h3 className="text-3xl text-primary md:text-4xl">{exhibition.name}</h3>
            <p className="mt-4 max-w-lg text-muted-foreground">{exhibition.description}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

function About() {
  return (
    <>
      <PageHero
        label="Green Acre Designs"
        title="About Us"
        image={aboutHero}
        dark
        intro="We bring brands into real spaces | creating exhibition stands | stages and interiors that invite people to connect. From the first idea to installation we coordinate each project around your brand | audience and event."
      />
      <section className="py-24">
        <Container>
          <p className="eyebrow text-primary">Exhibitions we cover</p>
          <h2 className="mt-4 text-5xl md:text-7xl">Across South Africa.</h2>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
            From mining and energy to tourism | healthcare | food and rail we cover exhibitions
            across South Africa. Wherever you exhibit we help turn your brand's story into a space
            people remember.
          </p>
          <ExhibitionCoverage />
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <h2 className="text-5xl md:text-7xl">What we value</h2>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {values.map(({ I, t, d }, i) => (
              <Reveal key={t} delay={i * 0.1} blur>
                <div className="group h-full border bg-card p-10 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent hover:shadow-lift">
                  <I
                    className="h-10 w-10 text-primary transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110"
                    strokeWidth={1.5}
                  />
                  <h3 className="mt-10 text-3xl">{t}</h3>
                  <p className="mt-4 text-muted-foreground">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-24">
        <Container className="grid gap-5 md:grid-cols-2">
          {[
            { c: "Johannesburg", a: contact.address },
            { c: "Cape Town", a: contact.capeTownAddress },
          ].map((o) => (
            <div key={o.c} className="bg-card p-10">
              <MapPin className="h-6 w-6 text-accent" />
              <h3 className="mt-6 text-4xl">{o.c}</h3>
              {o.a && <p className="mt-3 text-muted-foreground">{o.a}</p>}
            </div>
          ))}
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
