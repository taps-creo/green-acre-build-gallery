import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Handshake, Leaf, Ruler, MapPin } from "lucide-react";
import { contact, real } from "@/lib/site-data";
import { Reveal } from "@/components/site/motion";
import { Container, CtaBand, PageHero } from "@/components/site/Sections";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Green Acre Designs" },
      { name: "description", content: "13 years of exhibition and interior builds, with offices in Johannesburg and Cape Town. Built on sustainability, collaboration and craft." },
      { property: "og:title", content: "About Green Acre Designs" },
      { property: "og:description", content: "Since 2012: stand designers and constructors in Johannesburg and Cape Town." },
    ],
  }),
  component: About,
});

// Placeholder milestones — client to edit.
const milestones = [
  { y: "2012", t: "Green Acre Designs founded", d: "[Milestone placeholder — client to edit]" },
  { y: "2015", t: "In-house joinery workshop", d: "[Milestone placeholder — client to edit]" },
  { y: "2018", t: "CNC routing & print added", d: "[Milestone placeholder — client to edit]" },
  { y: "2021", t: "Cape Town office opens", d: "[Milestone placeholder — client to edit]" },
  { y: "2026", t: "13+ years, hundreds of builds", d: "[Milestone placeholder — client to edit]" },
];
const team = [
  { r: "Founder", n: "[Name to be supplied]" },
  { r: "Johannesburg Office Lead", n: "[Name to be supplied]" },
  { r: "Cape Town Office Lead", n: "[Name to be supplied]" },
];
const values = [
  { I: Leaf, t: "Sustainability", d: "Responsible material sourcing, reusable systems and builds designed to live more than one show." },
  { I: Handshake, t: "Collaboration", d: "We work as an extension of your team — open, responsive and invested in your result." },
  { I: Ruler, t: "Craft", d: "Furniture-grade finishes, precise engineering and an obsession with the details visitors touch." },
];

function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 50%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <ol ref={ref} className="relative ml-3 mt-16 space-y-16 border-l border-border pl-10 md:ml-[50%] md:pl-14">
      <motion.span aria-hidden className="absolute -left-px top-0 w-0.5 bg-accent" style={{ height: reduce ? "100%" : h }} />
      {milestones.map((m) => (
        <li key={m.y} className="relative">
          <motion.span aria-hidden className="absolute -left-[2.95rem] top-2 h-4 w-4 rounded-full border-2 border-accent bg-background md:-left-[4.2rem]" initial={reduce ? false : { scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} />
          <Reveal><p className="font-display text-5xl font-bold text-primary">{m.y}</p><h3 className="mt-2 text-2xl font-semibold">{m.t}</h3><p className="mt-1 text-sm text-muted-foreground">{m.d}</p></Reveal>
        </li>
      ))}
    </ol>
  );
}

function About() {
  return (
    <>
      <PageHero eyebrow="Since 2012" title="About Us" image={real.ngrt4}
        intro="For over 13 years, Green Acre Designs has planned and delivered exhibition stands, stages and interiors from offices in Johannesburg and Cape Town. We lead with sustainability, collaboration and craft — and measure success by how your visitors feel when they step onto your stand." />
      <section className="py-24"><Container><p className="eyebrow text-primary">Our story</p><h2 className="mt-4 text-5xl font-bold md:text-7xl">Thirteen years, built by hand.</h2><Timeline /></Container></section>

      <section className="bg-secondary py-24">
        <Container>
          <h2 className="text-5xl font-bold md:text-7xl">The team</h2>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {team.map((p) => (
              <div key={p.r} className="group aspect-[3/4] [perspective:1200px]">
                <div tabIndex={0} className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus-within:[transform:rotateY(180deg)]">
                  <div className="absolute inset-0 flex flex-col justify-end rounded-sm bg-card p-8 [backface-visibility:hidden]">
                    <div className="mb-auto flex aspect-square w-full items-center justify-center rounded-sm border border-dashed text-xs text-muted-foreground">Photo slot — client to supply</div>
                    <p className="eyebrow text-accent">{p.r}</p><p className="mt-2 font-display text-2xl font-semibold">{p.n}</p>
                  </div>
                  <div className="absolute inset-0 flex flex-col justify-center rounded-sm bg-primary p-8 text-primary-foreground [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <p className="eyebrow text-accent">{p.r}</p>
                    <p className="mt-4 leading-relaxed opacity-90">[Short bio placeholder — client to supply a two or three sentence introduction.]</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <h2 className="text-5xl font-bold md:text-7xl">What we value</h2>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {values.map(({ I, t, d }, i) => (
              <Reveal key={t} delay={i * 0.1} blur>
                <div className="group h-full rounded-sm border bg-card p-10 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent hover:shadow-lift">
                  <I className="h-10 w-10 text-primary transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110" strokeWidth={1.5} />
                  <h3 className="mt-10 text-3xl font-semibold">{t}</h3><p className="mt-4 text-muted-foreground">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-24">
        <Container className="grid gap-5 md:grid-cols-2">
          {[{ c: "Johannesburg", a: contact.address }, { c: "Cape Town", a: "Address to be confirmed" }].map((o) => (
            <div key={o.c} className="rounded-sm bg-card p-10">
              <MapPin className="h-6 w-6 text-accent" /><h3 className="mt-6 text-4xl font-bold">{o.c}</h3><p className="mt-3 text-muted-foreground">{o.a}</p>
            </div>
          ))}
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
