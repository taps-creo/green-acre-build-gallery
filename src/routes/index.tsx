import { createFileRoute, Link } from "@tanstack/react-router";
import { useReducedMotion } from "framer-motion";
import { lazy, Suspense, useEffect, useState } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { CountUp, KineticText, ParallaxImage, Reveal } from "@/components/site/motion";
import { SweepButton } from "@/components/site/Buttons";
import { ClientMarquee, Container, CtaBand, ProcessScrolly, ProjectGrid, ServicesGrid } from "@/components/site/Sections";
import { real } from "@/lib/site-data";

const Hero3D = lazy(() => import("@/components/site/Hero3D"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Green Acre Designs — We Build Experiences" },
      { name: "description", content: "Immersive exhibition stands, corporate stages and retail spaces designed and built by Green Acre Designs in Johannesburg and Cape Town since 2012." },
      { property: "og:title", content: "Green Acre Designs — We Build Experiences" },
      { property: "og:description", content: "Exhibition stands, conference stages and retail spaces. Johannesburg & Cape Town." },
    ],
  }),
  component: Home,
});

function webglOk() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
}

function HeroVisual() {
  const reduce = !!useReducedMotion();
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    const lowPower = (navigator.hardwareConcurrency ?? 8) <= 2;
    setOk(webglOk() && !lowPower);
  }, []);
  const fallback = <img src={real.ngrt2} alt="NGRT exhibition stand built by Green Acre Designs" className="h-full w-full object-cover opacity-30" />;
  if (ok === null) return null;
  if (!ok) return fallback;
  return <Suspense fallback={null}><Hero3D reduce={reduce} /></Suspense>;
}

const why = [
  { t: "13+ Years of Experience", d: "Hundreds of projects delivered nationwide.", n: "13+" },
  { t: "Nationwide Teams", d: "Offices in Johannesburg & Cape Town.", n: "02" },
  { t: "Full Service", d: "Design, construction, logistics, installation.", n: "04" },
  { t: "Sustainability Focus", d: "Smart, responsible material sourcing.", n: "♻" },
  { t: "On-Time Guarantee", d: "Every project delivered on schedule.", n: "✓" },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-svh flex-col overflow-hidden">
        <div className="absolute inset-0 -z-0 md:left-[30%]"><ClientOnly fallback={null}><HeroVisual /></ClientOnly></div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" aria-hidden />
        <Container className="pointer-events-none relative flex flex-1 flex-col justify-center pb-16 pt-36">
          <p className="eyebrow text-primary">Since 2012</p>
          <h1 className="mt-6 max-w-6xl text-[3.2rem] font-bold leading-[0.92] sm:text-7xl lg:text-[7.5rem]">
            <span className="block">We Don't Just Build Stands.</span>
            <span className="block">
              <KineticText text="We " delay={0.4} />
              <KineticText text="Build" delay={0.5} />{" "}
              <KineticText text="Experiences." delay={0.7} charClassName="text-accent" />
            </span>
          </h1>
          <Reveal delay={1}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">Green Acre Designs transforms your concepts into immersive exhibition stands, corporate stages, and retail spaces — combining creativity, engineering, and flawless execution.</p>
          </Reveal>
          <Reveal delay={1.15} className="pointer-events-auto mt-10 flex flex-wrap gap-3">
            <SweepButton to="/contact" magnetic>Request a Quote</SweepButton>
            <SweepButton to="/portfolio" variant="ghost">See Our Work</SweepButton>
          </Reveal>
        </Container>
        <Container className="relative w-full">
          <dl className="grid grid-cols-3 border-t py-8">
            {[{ n: 13, l: "Years Experience" }, { n: 2, l: "Offices · JHB & CPT" }, { n: 7, l: "Core Services" }].map((s) => (
              <div key={s.l}>
                <dt className="order-2 mt-1 text-xs text-muted-foreground md:text-sm">{s.l}</dt>
                <dd className="font-display text-4xl font-bold tracking-tight text-primary md:text-6xl"><CountUp to={s.n} /></dd>
              </div>
            ))}
          </dl>
        </Container>
        <div className="bob absolute bottom-32 right-8 hidden flex-col items-center gap-2 text-xs text-muted-foreground md:flex" aria-hidden>
          <span className="eyebrow [writing-mode:vertical-rl]">Scroll</span><ChevronDown className="h-4 w-4" />
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="py-24 md:py-36">
        <Container className="grid gap-14 md:grid-cols-12 md:items-center">
          <div className="md:col-span-6">
            <Reveal><div className="flex gap-2">{["Design", "Architecture"].map((t) => <span key={t} className="rounded-full border px-4 py-1.5 text-xs">{t}</span>)}</div></Reveal>
            <Reveal delay={0.1}><h2 className="mt-8 text-5xl font-bold md:text-7xl">Best Designers and Stand Constructors.</h2></Reveal>
            <Reveal delay={0.2}><p className="mt-8 text-lg leading-relaxed text-muted-foreground">With over 13 years in business, Green Acre Designs is the master in projects planning and executions with offices in both Johannesburg and Capetown. We strive in ensuring clients not only get the best customer service, but also experience their stands a masterpiece in real life.</p></Reveal>
            <Reveal delay={0.3}><p className="mt-4 text-lg leading-relaxed text-muted-foreground">We believe in sustainability, collaboration and aim to spark conversations and encourage exploration at your stand.</p></Reveal>
            <Reveal delay={0.4} className="mt-10"><SweepButton to="/about" variant="ghost">Read More</SweepButton></Reveal>
          </div>
          <div className="md:col-span-6">
            <ParallaxImage src={real.ngrt1} alt="NGRT exhibition stand with curved orange canopy, built by Green Acre Designs" className="aspect-[4/5] rounded-sm" speed={0.8} />
          </div>
        </Container>
      </section>

      <ServicesGrid />
      <ProcessScrolly />

      {/* WHY */}
      <section className="py-24 md:py-36">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5"><div className="md:sticky md:top-32">
            <p className="eyebrow text-primary">Why us</p>
            <h2 className="mt-4 text-5xl font-bold md:text-7xl">Why Green Acre Designs?</h2>
          </div></div>
          <ul className="md:col-span-7">
            {why.map((w, i) => (
              <Reveal key={w.t} delay={i * 0.05}>
                <li className="group flex items-start gap-8 border-b py-10">
                  <span className="w-20 shrink-0 font-display text-5xl font-bold text-accent transition-transform duration-500 group-hover:-translate-y-1">{w.n}</span>
                  <div><h3 className="text-3xl font-semibold">{w.t}</h3><p className="mt-2 text-muted-foreground">{w.d}</p></div>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* WORK */}
      <section className="bg-secondary py-24 md:py-36">
        <Container>
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div><p className="eyebrow text-primary">Recent Work</p><h2 className="mt-4 text-5xl font-bold md:text-7xl">Awesome Portfolio</h2></div>
            <Link to="/portfolio" className="link-draw font-display text-sm">View all projects</Link>
          </div>
          <ProjectGrid />
        </Container>
      </section>

      <ClientMarquee />
      <CtaBand />
    </>
  );
}
