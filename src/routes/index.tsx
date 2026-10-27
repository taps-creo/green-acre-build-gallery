import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { CountUp, KineticText, Reveal } from "@/components/site/motion";
import { SweepButton } from "@/components/site/Buttons";
import { ClientMarquee, Container, CtaBand, ProcessScrolly, ProjectGrid, SectionLabel, ServicesList } from "@/components/site/Sections";
import { mood } from "@/lib/site-data";
import showreel from "@/assets/green-acre.mp4.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Green Acre Designs | Exhibition Stands, Stages & Retail Spaces" },
      { name: "description", content: "Immersive exhibition stands, corporate stages and retail spaces designed and built by Green Acre Designs in Johannesburg and Cape Town since 2012." },
      { property: "og:title", content: "Green Acre Designs | We Build Experiences" },
      { property: "og:description", content: "Exhibition stands, conference stages and retail spaces. Johannesburg and Cape Town." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Star({ className, d, small }: { className?: string; d: number; small?: boolean }) {
  return <span aria-hidden className={`twinkle pointer-events-none absolute ${small ? "h-4 w-4 sm:h-6 sm:w-6" : "h-7 w-7 sm:h-11 sm:w-11"} ${className ?? ""}`} style={{ animationDelay: `${d}s` }} />;
}
function Shoot({ className, d }: { className?: string; d: number }) {
  return <span aria-hidden className={`shooting-star pointer-events-none absolute ${className ?? ""}`} style={{ animationDelay: `${d}s` }} />;
}

function Showreel() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    v.volume = 1;
    v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
  }, []);
  return <video ref={ref} src={showreel.url} className="aspect-video w-full rounded-sm bg-stone object-cover" autoPlay loop playsInline controls preload="metadata" aria-label="Green Acre Designs showreel" />;
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobile();
  const reduce = prefersReduced || isMobile;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });

  return (
    <section
      ref={ref}
      className="grain relative flex min-h-[100svh] md:min-h-[92svh] flex-col overflow-hidden bg-background text-foreground"
      onMouseMove={(e) => {
        if (reduce) return;
        mx.set((e.clientX / window.innerWidth - 0.5) * -24);
        my.set((e.clientY / window.innerHeight - 0.5) * -16);
      }}
    >
      <motion.div className="absolute -inset-8" style={reduce ? {} : { y: imgY, x: mx, translateY: my }}>
        <img src={mood.hero} alt="White and timber exhibition stand in an empty exhibition hall" className="kenburns h-full w-full object-cover" fetchPriority="high" />
      </motion.div>
      <div className="absolute inset-0 bg-hero-light" aria-hidden />

      <motion.div style={reduce ? {} : { y: textY, opacity: fade }} className="relative flex flex-1 flex-col">
        <Container className="flex w-full flex-1 flex-col justify-end pb-8 pt-28 md:pb-10 md:pt-36">
          <SectionLabel n="EST.">Since 2012</SectionLabel>
          <h1 className="mt-6 text-[2.75rem] leading-[0.95] sm:text-7xl md:text-8xl xl:text-[9.5rem]">
            <span className="block">
              <span className="relative inline-block"><Star className="-top-[0.35em] left-[1.05em]" d={1.2} /><Star className="-top-[0.12em] left-[1.75em]" d={2.6} small /><Shoot className="-top-[0.3em] left-[0.6em]" d={2.2} /></span>
              <KineticText text="We Don't Just Build" />{" "}
              <span className="relative inline-block"><KineticText text="Stands." delay={0.48} /><Star className="top-[0.05em] -right-[0.45em]" d={1.8} /><Shoot className="top-[0.1em] -right-[0.9em]" d={4.4} /></span>
            </span>
            <span className="block italic text-accent-text">
              <KineticText text="We Build" delay={0.6} />{" "}<span className="relative inline-block"><KineticText text="Experiences." delay={0.81} /><Star className="-top-[0.3em] right-[0.4em]" d={3.2} /><Star className="bottom-[0.05em] -right-[0.35em]" d={0.6} small /><Shoot className="-top-[0.2em] right-[1.2em]" d={6.6} /></span></span>
          </h1>
          <div className="mt-8 grid gap-6 border-t border-ink/15 pt-6 md:mt-12 md:gap-8 md:pt-8 md:grid-cols-12 md:items-end">
            <Reveal immediate delay={1} className="md:col-span-5">
              <p className="max-w-md text-[0.95rem] leading-relaxed text-muted-foreground md:text-base">Green Acre Designs transforms your concepts into immersive exhibition stands, corporate stages, and retail spaces, combining creativity, engineering, and flawless execution.</p>
            </Reveal>
            <Reveal immediate delay={1.1} className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3 md:col-span-4 [&_a]:w-full [&_a]:justify-center [&_a]:gap-2 [&_a]:whitespace-nowrap [&_a]:px-3 [&_a]:tracking-[0.1em] sm:[&_a]:w-auto sm:[&_a]:gap-4 sm:[&_a]:px-7 sm:[&_a]:tracking-[0.16em]">
              <SweepButton to="/contact" variant="gold" magnetic={!isMobile}>Request a Quote</SweepButton>
              <SweepButton to="/portfolio" variant="outline">See Our Work</SweepButton>
            </Reveal>
            <dl className="grid grid-cols-3 gap-4 md:col-span-3">
              {[{ n: 13, l: "Years" }, { n: 2, l: "Offices" }, { n: 7, l: "Services" }].map((s) => (
                <div key={s.l} className="flex flex-col-reverse">
                  <dt className="eyebrow text-muted-foreground">{s.l}</dt>
                  <dd className="font-display text-4xl text-foreground md:text-5xl"><CountUp to={s.n} /></dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </motion.div>
      <div className="absolute bottom-10 right-5 hidden flex-col items-center gap-3 md:right-10 lg:flex" aria-hidden>
        <span className="eyebrow text-muted-foreground [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-border"><span className="bob absolute inset-x-0 top-0 h-5 bg-accent" /></span>
      </div>
    </section>
  );
}

const why = [
  { t: "13+ Years of Experience", d: "Hundreds of projects delivered nationwide." },
  { t: "Nationwide Teams", d: "Offices in Johannesburg & Cape Town." },
  { t: "Full Service", d: "Design, construction, logistics, installation." },
  { t: "Sustainability Focus", d: "Smart, responsible material sourcing." },
  { t: "On-Time Guarantee", d: "Every project delivered on schedule." },
];

function Home() {
  return (
    <>
      <Hero />

      {/* ABOUT */}
      <section className="bg-cream pt-28 pb-12 md:pt-40 md:pb-16">
        <Container className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel n="02">About</SectionLabel>
            <Reveal><h2 className="mt-8 text-6xl md:text-7xl xl:text-8xl">Best Designers and <em className="text-accent-text">Stand Constructors.</em></h2></Reveal>
            <div className="mt-10 flex gap-2">{["Design", "Architecture"].map((t) => <span key={t} className="eyebrow border border-ink/20 px-3 py-1.5">{t}</span>)}</div>
            <Reveal delay={0.1} className="mt-10 border-t border-ink/15 pt-6">
              <p className="eyebrow text-accent-text">Where we work</p>
              <p className="mt-3 font-display text-2xl leading-snug md:text-3xl">Present in South Africa, Swaziland, Botswana, Namibia and Zimbabwe.</p>
            </Reveal>
          </div>
          <div className="md:col-span-6 md:col-start-7 md:pt-24">
            <Reveal><p className="font-display text-3xl leading-[1.15] md:text-4xl">With over 13 years in business, Green Acre Designs is the master in projects planning and executions with offices in both Johannesburg and Capetown.</p></Reveal>
            <Reveal delay={0.1}><p className="mt-8 leading-relaxed text-muted-foreground">We strive in ensuring clients not only get the best customer service, but also experience their stands a masterpiece in real life. We believe in sustainability, collaboration and aim to spark conversations and encourage exploration at your stand.</p></Reveal>
            <Reveal delay={0.2} className="mt-10"><SweepButton to="/about" variant="outline">Read More</SweepButton></Reveal>
          </div>
        </Container>
        <Container className="mt-16 md:mt-20">
          <Reveal className="mx-auto w-full max-w-4xl">
            <Showreel />
          </Reveal>
        </Container>
      </section>

      <ServicesList />
      <ProcessScrolly />

      {/* WHY */}
      <section className="bg-stone py-28 md:py-40">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5"><div className="md:sticky md:top-32">
            <SectionLabel n="05">Why us</SectionLabel>
            <h2 className="mt-8 text-6xl md:text-8xl">Why Green Acre <em className="text-accent-text">Designs?</em></h2>
          </div></div>
          <ul className="border-t border-ink/15 md:col-span-7">
            {why.map((w, i) => (
              <Reveal key={w.t} delay={i * 0.05}>
                <li className="group grid grid-cols-[5rem_1fr] items-baseline border-b border-ink/15 py-10 md:grid-cols-[8rem_1fr]">
                  <span className="font-display text-6xl text-accent-text transition-transform duration-700 group-hover:-translate-y-1 md:text-7xl">0{i + 1}</span>
                  <div><h3 className="text-3xl md:text-4xl">{w.t}</h3><p className="mt-2 text-muted-foreground">{w.d}</p></div>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* WORK, real project photos */}
      <section className="bg-background py-28 text-foreground md:py-40">
        <Container>
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div><SectionLabel n="06">Recent Work</SectionLabel><h2 className="mt-8 text-6xl md:text-8xl">Awesome <em className="text-accent-text">Portfolio</em></h2></div>
            <Link to="/portfolio" className="link-draw eyebrow">View all projects</Link>
          </div>
          <ProjectGrid />
        </Container>
      </section>

      <ClientMarquee />
      <CtaBand />
    </>
  );
}
