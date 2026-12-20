import { createFileRoute } from "@tanstack/react-router";
import servicesHero from "@/assets/services-hero.jpg";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { services, mood } from "@/lib/site-data";
import { Reveal, RevealImage } from "@/components/site/motion";
import { Container, CtaBand, PageHero, ProcessScrolly } from "@/components/site/Sections";

export const Route = createFileRoute("/services")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Services | Green Acre Designs" },
      {
        name: "description",
        content:
          "Exhibition stands | conference stages | mall activations | shopfitting | kitchens | 3D design | CNC routing | printing and project management.",
      },
      { property: "og:title", content: "Services | Green Acre Designs" },
      {
        property: "og:description",
        content:
          "Design | fabrication | print and project coordination from concept to on-site installation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  const [active, setActive] = useState(services[0].slug);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    services.forEach((s) => {
      const el = document.getElementById(s.slug);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return (
    <>
      <PageHero
        label="What we do"
        title="Our Services"
        image={servicesHero}
        intro="Design | fabrication | print and installation coordinated around your stand | stage or space from the first concept to handover."
      />
      <Container className="grid gap-12 py-28 lg:grid-cols-12">
        <nav aria-label="Services" className="hidden lg:col-span-3 lg:block">
          <ul className="sticky top-32 border-l border-ink/15">
            {services.map((s, i) => (
              <li key={s.slug}>
                <a
                  href={`#${s.slug}`}
                  className={cn(
                    "-ml-px flex gap-4 border-l py-3 pl-5 text-sm transition-colors",
                    active === s.slug
                      ? "border-accent text-ink"
                      : "border-transparent text-muted-foreground hover:text-ink",
                  )}
                >
                  <span className="eyebrow text-accent">0{i + 1}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-32 lg:col-span-9">
          {services.map((s, i) => (
            <section
              key={s.slug}
              id={s.slug}
              className="grid scroll-mt-28 items-center gap-10 md:grid-cols-2 md:gap-16"
            >
              <RevealImage
                src={s.img}
                alt={`${s.title} by Green Acre Designs`}
                caption={`0${i + 1} / 07`}
                className={cn("aspect-[4/5]", i % 2 && "md:order-2")}
              />
              <div>
                <Reveal>
                  <span className="font-display text-8xl leading-none text-accent">0{i + 1}</span>
                  <h2 className="mt-6 text-5xl md:text-6xl">{s.title}</h2>
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="mt-8 text-lg leading-relaxed text-muted-foreground">{s.desc}</p>
                </Reveal>
                <Reveal delay={0.2}>
                  <p className="mt-6 border-l border-accent pl-5 leading-relaxed">{s.more}</p>
                </Reveal>
              </div>
            </section>
          ))}
        </div>
      </Container>
      <ProcessScrolly />
      <CtaBand />
    </>
  );
}
