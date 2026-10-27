import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { KineticText, Reveal } from "@/components/site/motion";
import { SweepButton } from "@/components/site/Buttons";
import { ClientMarquee, Container, CtaBand, ProcessScrolly, SectionLabel, ServicesList } from "@/components/site/Sections";
import heroDesktop from "@/assets/home-branded-wide.webp";
import heroMobile from "@/assets/home-branded-mobile.webp";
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
    links: [
      { rel: "preload", as: "image", href: heroMobile, media: "(max-width: 767px)", fetchPriority: "high" },
      { rel: "preload", as: "image", href: heroDesktop, media: "(min-width: 768px)", fetchPriority: "high" },
    ],
  }),
  component: Home,
});

function Showreel() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.volume = 1;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        v.muted = false;
        v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
      } else v.pause();
    }, { threshold: 0.5 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={showreel.url} className="showreel-video aspect-video w-full rounded-sm bg-stone object-cover" loop playsInline controls preload="metadata" aria-label="Green Acre Designs showreel" />;
}

function Hero() {
  const isMobile = useIsMobile();

  return (
    <section className="home-hero relative flex flex-col overflow-hidden bg-background text-foreground">
      <div className="home-hero-photo absolute inset-0">
        <picture>
          <source media="(max-width: 767px)" srcSet={heroMobile} />
          <img src={heroDesktop} alt="Green Acre branded exhibition stand concept with oak details and architectural wall graphics" width={1376} height={768} className="h-full w-full object-cover" fetchPriority="high" decoding="async" />
        </picture>
      </div>
      <div className="home-hero-fade absolute inset-0" aria-hidden />

      <div className="relative flex flex-1 flex-col">
        <Container className="home-hero-container flex w-full flex-1 flex-col justify-center">
          <div className="home-hero-copy">
          <p className="eyebrow text-accent-text">Since 2012</p>
          <h1 className="home-hero-title mt-4">
            <span className="block"><KineticText text="We Don't Just" /></span>
            <span className="block"><KineticText text="Build Stands." delay={0.2} /></span>
            <span className="block italic text-accent-text"><KineticText text="We Build" delay={0.4} /></span>
            <span className="block italic text-accent-text"><KineticText text="Experiences." delay={0.6} /></span>
          </h1>
          <div className="relative mt-4 grid gap-3">
                        <Reveal immediate delay={0.8}>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground md:text-[0.95rem]">Green Acre Designs transforms your concepts into immersive exhibition stands, corporate stages, and retail spaces, combining creativity, engineering, and flawless execution.</p>
            </Reveal>
            <Reveal immediate delay={0.9} className="relative grid grid-cols-2 gap-2 [&_a]:w-full [&_a]:justify-center [&_a]:gap-2 [&_a]:whitespace-nowrap [&_a]:px-2 [&_a]:tracking-[0.08em]">
              <SweepButton to="/contact" variant="gold" magnetic={!isMobile}>Request a Quote</SweepButton>
              <SweepButton to="/portfolio" variant="text" className="text-[0.8rem] md:text-sm">See Our Work</SweepButton>
            </Reveal>
          </div>
          </div>
        </Container>
      </div>
      <a href="#home-about" aria-label="Scroll to About Green Acre" className="absolute bottom-4 right-6 inline-flex h-10 w-10 items-center justify-center text-ink transition-colors hover:text-accent-text md:right-10"><ArrowDown className="h-5 w-5" strokeWidth={1.5} /></a>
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
      <section id="home-about" className="scroll-mt-24 bg-cream pt-28 pb-12 md:pt-40 md:pb-16">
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

      <ClientMarquee />
      <CtaBand />
    </>
  );
}
