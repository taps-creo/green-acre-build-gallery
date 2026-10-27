import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { services, mood } from "@/lib/site-data";
import { ParallaxImage, Reveal } from "@/components/site/motion";
import { Container, CtaBand, PageHero, ProcessScrolly } from "@/components/site/Sections";
import { ServiceIcon } from "@/components/site/ServiceIcon";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Green Acre Designs" },
      { name: "description", content: "Exhibition stands, conference stages, mall activations, shopfitting, kitchens, 3D design, CNC routing, printing and project management." },
      { property: "og:title", content: "Services — Green Acre Designs" },
      { property: "og:description", content: "Seven core services, one in-house team — from 3D concept to on-site installation." },
    ],
  }),
  component: Services,
});

function Services() {
  const [active, setActive] = useState(services[0].slug);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    services.forEach((s) => { const el = document.getElementById(s.slug); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <>
      <PageHero eyebrow="What we do" title="Our Services" image={mood.workshop} intro="Seven disciplines under one roof — so the stand, stage or space you approve in 3D is exactly what gets built, installed and handed over." />
      <Container className="grid gap-12 pb-24 lg:grid-cols-12">
        <nav aria-label="Services" className="hidden lg:col-span-3 lg:block">
          <ul className="sticky top-32 space-y-1 border-l">
            {services.map((s) => (
              <li key={s.slug}>
                <a href={`#${s.slug}`} className={cn("-ml-px block border-l-2 py-2.5 pl-5 text-sm transition-colors", active === s.slug ? "border-accent font-medium text-foreground" : "border-transparent text-muted-foreground hover:text-foreground")}>{s.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-28 lg:col-span-9">
          {services.map((s, i) => (
            <section key={s.slug} id={s.slug} className="group grid scroll-mt-28 items-center gap-10 md:grid-cols-2">
              <ParallaxImage src={s.img} alt={`${s.title} by Green Acre Designs`} className={cn("aspect-[4/5] rounded-sm", i % 2 && "md:order-2")} />
              <div>
                <Reveal><ServiceIcon kind={s.icon} /></Reveal>
                <Reveal delay={0.1}><p className="mt-6 font-display text-sm text-accent">0{i + 1}</p><h2 className="mt-2 text-4xl font-bold md:text-5xl">{s.title}</h2></Reveal>
                <Reveal delay={0.2}><p className="mt-6 text-lg leading-relaxed text-muted-foreground">{s.desc}</p></Reveal>
                <Reveal delay={0.3}><p className="mt-4 leading-relaxed text-foreground">{s.more}</p></Reveal>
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
