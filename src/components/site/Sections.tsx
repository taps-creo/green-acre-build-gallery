import { Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { clientLogos, mood, processSteps, projects, services } from "@/lib/site-data";
import { KineticText, Reveal, RevealImage, useHydratedReducedMotion } from "./motion";
import { SweepButton } from "./Buttons";
import ctaHero from "@/assets/cta-hero.jpg";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto max-w-[1680px] px-5 md:px-10", className)}>{children}</div>;
}

export function SectionLabel({
  n,
  children,
  light,
}: {
  n: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <div
      className={cn("flex items-center gap-4", light ? "text-cream/60" : "text-muted-foreground")}
    >
      <span className="eyebrow text-accent-text">{n}</span>
      <span className={cn("h-px w-10", light ? "bg-cream/25" : "bg-ink/20")} />
      <span className="eyebrow">{children}</span>
    </div>
  );
}

/** Light page hero with full-bleed image. */
export function PageHero({
  label,
  title,
  intro,
  image,
  dark = false,
}: {
  label: string;
  title: string;
  intro?: string;
  image: string;
  dark?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  return (
    <section
      ref={ref}
      className={cn(
        "grain relative flex min-h-[78svh] items-end overflow-hidden bg-background",
        dark ? "text-cream" : "text-foreground",
      )}
    >
      <motion.div style={reduce ? {} : { y }} className="absolute inset-0">
        <img
          src={image}
          alt=""
          fetchPriority="high"
          width={1920}
          height={1080}
          className="kenburns h-full w-full object-cover"
        />
      </motion.div>
      <div
        className={cn("absolute inset-0", dark ? "bg-hero-dark" : "bg-hero-light")}
        aria-hidden
      />
      <Container className="relative w-full pb-16 pt-40 md:pb-24">
        <SectionLabel n="GA" light={dark}>
          {label}
        </SectionLabel>
        <h1 className="mt-8 text-[4.2rem] sm:text-8xl lg:text-[11rem]">
          <KineticText text={title} />
        </h1>
        {intro && (
          <Reveal delay={0.3}>
            <p
              className={cn(
                "mt-8 max-w-2xl text-lg leading-relaxed",
                dark ? "text-cream" : "text-muted-foreground",
              )}
            >
              {intro}
            </p>
          </Reveal>
        )}
      </Container>
    </section>
  );
}

/** Editorial list of services; an image follows the cursor on hover. */
export function ServicesList() {
  const [hover, setHover] = useState<number | null>(null);
  const reduce = useHydratedReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 22 });
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 22 });
  const ref = useRef<HTMLDivElement>(null);
  return (
    <section className="bg-cream pt-12 pb-28 md:pt-16 md:pb-40">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SectionLabel n="03">What We Do</SectionLabel>
            <h2 className="mt-8 text-6xl md:text-8xl">
              Our <em className="text-accent-text">Services</em>
            </h2>
          </div>
          <p className="text-muted-foreground md:col-span-4 md:col-start-9">
            From design and fabrication to print and installation we coordinate the services your
            stand | stage or space needs.
          </p>
        </div>
        <div
          ref={ref}
          className="relative mt-20 border-t border-ink/15"
          onMouseMove={(e) => {
            const r = ref.current?.getBoundingClientRect();
            if (!r) return;
            x.set(e.clientX - r.left);
            y.set(e.clientY - r.top);
          }}
          onMouseLeave={() => setHover(null)}
        >
          {services.map((s, i) => (
            <Link
              key={s.slug}
              to="/services"
              hash={s.slug}
              onMouseEnter={() => setHover(i)}
              className="group relative grid grid-cols-12 items-center gap-4 border-b border-ink/15 py-8 transition-colors duration-500 md:py-10"
            >
              <span className="eyebrow col-span-2 text-muted-foreground md:col-span-1">
                0{i + 1}
              </span>
              <h3 className="col-span-10 text-3xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 md:col-span-6 md:text-5xl">
                {s.title}
              </h3>
              <p className="col-span-12 hidden text-sm leading-relaxed text-muted-foreground md:col-span-4 md:block">
                {s.desc}
              </p>
              <span className="col-span-1 hidden justify-self-end md:block">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </span>
              <img
                src={s.img}
                alt=""
                loading="lazy"
                className="col-span-12 aspect-[16/9] w-full object-cover md:hidden"
              />
            </Link>
          ))}
          {!reduce && (
            <motion.div
              aria-hidden
              style={{ x, y }}
              className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block"
            >
              <AnimatePresence>
                {hover !== null && (
                  <motion.div
                    key="frame"
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="relative -ml-[160px] -mt-[200px] h-[400px] w-[320px] overflow-hidden shadow-lift"
                  >
                    {services.map((s, i) => (
                      <motion.img
                        key={s.slug}
                        src={s.img}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover"
                        animate={{ opacity: hover === i ? 1 : 0, scale: hover === i ? 1 : 1.15 }}
                        transition={{ duration: 0.6 }}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </Container>
    </section>
  );
}

/** Pinned process: steps on the left, a large image frame on the right that wipes between steps. */
export function ProcessScrolly() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  const line = useTransform(scrollYProgress, [0, 1], [0, 1]);
  useEffect(
    () =>
      scrollYProgress.on("change", (v) =>
        setActive(
          Math.min(processSteps.length - 1, Math.max(0, Math.floor(v * processSteps.length))),
        ),
      ),
    [scrollYProgress],
  );

  return (
    <section
      ref={ref}
      className="relative bg-secondary text-foreground"
      style={{ height: reduce ? "auto" : `${processSteps.length * 70 + 60}vh` }}
    >
      <div
        className={cn(
          "grain flex min-h-screen items-center overflow-hidden",
          !reduce && "sticky top-0 h-screen",
        )}
      >
        <Container className="grid w-full gap-10 py-24 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col lg:col-span-6">
            <SectionLabel n="04">Process</SectionLabel>
            <h2 className="mt-8 text-5xl md:text-7xl xl:text-8xl">
              From Concept <br />
              to <em className="text-accent-text">Completion</em>
            </h2>
            <p className="mt-6 max-w-md text-muted-foreground">
              Every standout project follows a process that guarantees results.
            </p>
            <div className="relative mt-12 flex gap-8">
              <div className="relative w-px shrink-0 bg-border">
                <motion.div
                  className="absolute inset-x-0 top-0 h-full origin-top bg-accent"
                  style={{ scaleY: reduce ? 1 : line }}
                />
              </div>
              <ol className="flex-1 space-y-1">
                {processSteps.map((s, i) => {
                  const on = reduce || i === active;
                  return (
                    <li
                      key={s.n}
                      className={cn(
                        "grid grid-cols-[3rem_1fr] items-baseline py-3 transition-all duration-700",
                        on ? "opacity-100" : "opacity-30",
                      )}
                    >
                      <span className="eyebrow text-accent-text">{s.n}</span>
                      <div>
                        <h3 className="text-3xl md:text-4xl">{s.title}</h3>
                        <motion.p
                          initial={false}
                          animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }}
                          className="overflow-hidden text-sm text-muted-foreground"
                        >
                          <span className="block pt-2">{s.desc}</span>
                        </motion.p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
          <div className="relative hidden lg:col-span-6 lg:block">
            <div className="relative ml-auto aspect-[4/5] max-h-[78vh] overflow-hidden">
              {processSteps.map((s, i) => (
                <motion.img
                  key={s.n}
                  src={s.img}
                  alt={`${s.title}: ${s.desc}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={false}
                  animate={{
                    clipPath: i <= active ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)",
                    scale: i === active ? 1 : 1.15,
                  }}
                  style={{ zIndex: i }}
                  transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between bg-rise p-6">
                <span className="font-display text-8xl leading-none text-cream">
                  {processSteps[active].n}
                </span>
                <span className="eyebrow text-cream/70">{processSteps[active].title}</span>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

export function ProjectGrid({ limit }: { limit?: number }) {
  const list = projects.slice(0, limit);
  return (
    <ul className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-20">
      {list.map((project, i) => (
        <li key={project.slug} className="min-w-0">
          <Link
            to="/portfolio/$slug"
            params={{ slug: project.slug }}
            aria-label={`View ${project.name} project`}
            className="group block focus-visible:outline-offset-8"
          >
            <div className="aspect-[4/3] overflow-hidden bg-secondary">
              <img
                src={project.img}
                alt={`${project.name} exhibition stand`}
                loading={i < 2 ? "eager" : "lazy"}
                className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.035]"
              />
            </div>
            <div className="mt-6 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="eyebrow text-accent-text">
                  {project.details.date} · {project.details.size}
                </p>
                <h2 className="mt-3 text-4xl leading-tight md:text-5xl">{project.name}</h2>
              </div>
              <ArrowUpRight
                aria-hidden
                className="mt-2 h-7 w-7 shrink-0 text-accent-text transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </div>
            <p className="mt-3 text-sm font-medium text-foreground">{project.details.trade}</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
              {project.summary}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <p className="text-xs leading-relaxed text-muted-foreground">{project.event}</p>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
                View project <ArrowRight aria-hidden className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ClientMarquee() {
  const row = [...clientLogos, ...clientLogos];
  return (
    <section className="overflow-hidden bg-cream py-28 md:py-36">
      <Container className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel n="07">Clients</SectionLabel>
        </div>
        <Reveal className="md:col-span-9">
          <p className="font-display text-3xl leading-[1.1] md:text-5xl">
            We genuinely believe that a seamless execution | process and excellent service delivery
            is the ultimate <em className="text-accent-text">empowering tool</em> when it comes to
            the commercial success of a construction project.
          </p>
        </Reveal>
      </Container>
      <div className="relative mt-20 border-y border-ink/10 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <ul className="marquee flex w-max hover:[animation-play-state:paused]">
          {row.map((l, i) => (
            <li
              key={i}
              className="flex h-32 w-64 shrink-0 items-center justify-center border-r border-ink/10 px-10"
              aria-hidden={i >= clientLogos.length}
            >
              <img
                src={l.src}
                alt={l.name}
                loading="lazy"
                className="max-h-16 max-w-full w-auto object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="grain relative overflow-hidden bg-background text-foreground">
      <RevealImage
        src={ctaHero}
        alt="Open exhibition stand with oak slat screens | a reception counter and a backlit landscape wall in a bright hall"
        className="absolute inset-0"
      />
      <div className="absolute inset-0 bg-hero-light" aria-hidden />
      <Container className="relative py-32 md:py-48">
        <div
          className="pointer-events-none absolute -inset-x-10 inset-y-[-1.5rem] bg-cream/40 [mask-image:linear-gradient(to_bottom,transparent,black_16%,black_84%,transparent)]"
          aria-hidden
        />
        <div className="relative">
          <SectionLabel n="08">Start a project</SectionLabel>
        </div>
        <h2 className="relative mt-8 max-w-5xl text-6xl md:text-8xl xl:text-9xl">
          Let's build something <em className="text-accent-text">unforgettable.</em>
        </h2>
        <div className="relative mt-12 flex flex-wrap gap-3">
          <SweepButton to="/contact" variant="gold" magnetic>
            Request a Quote
          </SweepButton>
          <SweepButton to="/portfolio" variant="outline">
            See Our Work
          </SweepButton>
        </div>
      </Container>
    </section>
  );
}
