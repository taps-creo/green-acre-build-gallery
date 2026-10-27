import { Link } from "@tanstack/react-router";
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { clientLogos, mood, processSteps, projects, services, type Category } from "@/lib/site-data";
import { KineticText, Reveal, RevealImage } from "./motion";
import { SweepButton } from "./Buttons";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto max-w-[1680px] px-5 md:px-10", className)}>{children}</div>;
}

export function SectionLabel({ n, children, light }: { n: string; children: ReactNode; light?: boolean }) {
  return (
    <div className={cn("flex items-center gap-4", light ? "text-cream/60" : "text-muted-foreground")}>
      <span className="eyebrow text-accent">{n}</span>
      <span className={cn("h-px w-10", light ? "bg-cream/25" : "bg-ink/20")} />
      <span className="eyebrow">{children}</span>
    </div>
  );
}

/** Dark page hero with full-bleed image. */
export function PageHero({ label, title, intro, image }: { label: string; title: string; intro?: string; image: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  return (
    <section ref={ref} className="grain relative flex min-h-[78svh] items-end overflow-hidden bg-primary-deep text-cream">
      <motion.div style={reduce ? {} : { y }} className="absolute inset-0">
        <img src={image} alt="" className="kenburns h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-rise" aria-hidden />
      <div className="absolute inset-0 bg-hero opacity-70" aria-hidden />
      <Container className="relative w-full pb-16 pt-40 md:pb-24">
        <SectionLabel n="GA" light>{label}</SectionLabel>
        <h1 className="mt-8 text-[4.2rem] sm:text-8xl lg:text-[11rem]"><KineticText text={title} /></h1>
        {intro && <Reveal delay={0.3}><p className="mt-8 max-w-2xl text-lg leading-relaxed text-cream/75">{intro}</p></Reveal>}
      </Container>
    </section>
  );
}

/** Editorial list of services; an image follows the cursor on hover. */
export function ServicesList() {
  const [hover, setHover] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 22 });
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 22 });
  const ref = useRef<HTMLDivElement>(null);
  return (
    <section className="bg-cream py-28 md:py-40">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SectionLabel n="03">What We Do</SectionLabel>
            <h2 className="mt-8 text-6xl md:text-8xl">Our <em className="text-accent">Services</em></h2>
          </div>
          <p className="text-muted-foreground md:col-span-4 md:col-start-9">Seven disciplines, one in-house team. Design, joinery, print and installation under one roof, so nothing is lost between drawing and build.</p>
        </div>
        <div
          ref={ref}
          className="relative mt-20 border-t border-ink/15"
          onMouseMove={(e) => {
            const r = ref.current?.getBoundingClientRect();
            if (!r) return;
            x.set(e.clientX - r.left); y.set(e.clientY - r.top);
          }}
          onMouseLeave={() => setHover(null)}
        >
          {services.map((s, i) => (
            <Link key={s.slug} to="/services" hash={s.slug} onMouseEnter={() => setHover(i)}
              className="group relative grid grid-cols-12 items-center gap-4 border-b border-ink/15 py-8 transition-colors duration-500 md:py-10">
              <span className="eyebrow col-span-2 text-muted-foreground md:col-span-1">0{i + 1}</span>
              <h3 className="col-span-10 text-3xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 md:col-span-6 md:text-5xl">{s.title}</h3>
              <p className="col-span-12 hidden text-sm leading-relaxed text-muted-foreground md:col-span-4 md:block">{s.desc}</p>
              <span className="col-span-1 hidden justify-self-end md:block">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent"><ArrowUpRight className="h-4 w-4" /></span>
              </span>
              <img src={s.img} alt="" loading="lazy" className="col-span-12 aspect-[16/9] w-full object-cover md:hidden" />
            </Link>
          ))}
          {!reduce && (
            <motion.div aria-hidden style={{ x, y }} className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block">
              <AnimatePresence>
                {hover !== null && (
                  <motion.div key="frame" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="relative -ml-[160px] -mt-[200px] h-[400px] w-[320px] overflow-hidden shadow-lift">
                    {services.map((s, i) => (
                      <motion.img key={s.slug} src={s.img} alt="" className="absolute inset-0 h-full w-full object-cover" animate={{ opacity: hover === i ? 1 : 0, scale: hover === i ? 1 : 1.15 }} transition={{ duration: 0.6 }} />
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
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  const line = useTransform(scrollYProgress, [0, 1], [0, 1]);
  useEffect(() => scrollYProgress.on("change", (v) => setActive(Math.min(processSteps.length - 1, Math.max(0, Math.floor(v * processSteps.length))))), [scrollYProgress]);

  return (
    <section ref={ref} className="relative bg-primary-deep text-cream" style={{ height: reduce ? "auto" : `${processSteps.length * 70 + 60}vh` }}>
      <div className={cn("grain flex min-h-screen items-center overflow-hidden", !reduce && "sticky top-0 h-screen")}>
        <Container className="grid w-full gap-10 py-24 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col lg:col-span-6">
            <SectionLabel n="04" light>Process</SectionLabel>
            <h2 className="mt-8 text-5xl md:text-7xl xl:text-8xl">From Concept <br />to <em className="text-accent">Completion</em></h2>
            <p className="mt-6 max-w-md text-cream/65">Every standout project follows a process that guarantees results.</p>
            <div className="relative mt-12 flex gap-8">
              <div className="relative w-px shrink-0 bg-cream/15">
                <motion.div className="absolute inset-x-0 top-0 h-full origin-top bg-accent" style={{ scaleY: reduce ? 1 : line }} />
              </div>
              <ol className="flex-1 space-y-1">
                {processSteps.map((s, i) => {
                  const on = reduce || i === active;
                  return (
                    <li key={s.n} className={cn("grid grid-cols-[3rem_1fr] items-baseline py-3 transition-all duration-700", on ? "opacity-100" : "opacity-30")}>
                      <span className="eyebrow text-accent">{s.n}</span>
                      <div>
                        <h3 className="text-3xl md:text-4xl">{s.title}</h3>
                        <motion.p initial={false} animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }} className="overflow-hidden text-sm text-cream/65">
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
                <motion.img key={s.n} src={s.img} alt={`${s.title}: ${s.desc}`} loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={false}
                  animate={{ clipPath: i <= active ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)", scale: i === active ? 1 : 1.15 }}
                  style={{ zIndex: i }}
                  transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }} />
              ))}
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between bg-rise p-6">
                <span className="font-display text-8xl leading-none text-cream">{processSteps[active].n}</span>
                <span className="eyebrow text-cream/70">{processSteps[active].title}</span>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

const filters: ("All" | Category)[] = ["All", "Exhibition Stands", "Retail", "Corporate"];

export function ProjectGrid({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [box, setBox] = useState<number | null>(null);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const list = projects.filter((p) => filter === "All" || p.category === filter).slice(0, limit);

  useEffect(() => {
    if (box === null) return;
    const on = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBox(null);
      if (e.key === "ArrowRight") setBox((b) => (b! + 1) % list.length);
      if (e.key === "ArrowLeft") setBox((b) => (b! - 1 + list.length) % list.length);
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [box, list.length]);

  // Asymmetric editorial layout: alternate wide + narrow tiles.
  const spans = ["md:col-span-7", "md:col-span-5 md:mt-32", "md:col-span-5", "md:col-span-7 md:-mt-24", "md:col-span-6", "md:col-span-6 md:mt-24"];

  return (
    <>
      <div className="flex flex-wrap gap-x-8 gap-y-3" role="tablist" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
            className={cn("eyebrow relative pb-2 transition-colors", filter === f ? "text-current" : "opacity-50 hover:opacity-100")}>
            {f} <sup className="ml-0.5 text-accent">{f === "All" ? projects.length : projects.filter((p) => p.category === f).length}</sup>
            {filter === f && <motion.span layoutId="pill" className="absolute inset-x-0 bottom-0 h-px bg-accent" />}
          </button>
        ))}
      </div>
      <LayoutGroup>
        <motion.ul layout className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.li key={p.slug} layout initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className={spans[i % spans.length]}>
                <button data-cursor="view" onClick={() => setBox(i)} aria-label={`Open ${p.name} project`} className="group block w-full text-left">
                  <div className={cn("relative overflow-hidden bg-ink", i % 3 === 1 ? "aspect-[4/5]" : "aspect-[5/4]")}>
                    {!loaded[p.slug] && <div className="shimmer absolute inset-0" aria-hidden />}
                    <img src={p.img} alt={`${p.name}, ${p.category} by Green Acre Designs`} loading="lazy" onLoad={() => setLoaded((l) => ({ ...l, [p.slug]: true }))}
                      className="relative h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]" />
                    <div className="absolute inset-0 translate-y-full bg-rise transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                    <span className="eyebrow absolute bottom-6 left-6 translate-y-4 text-cream opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">View project</span>
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-current/15 pb-5">
                    <div className="flex items-baseline gap-5">
                      <span className="eyebrow text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-4xl md:text-5xl">{p.name}</span>
                    </div>
                    <span className="eyebrow opacity-60">{p.category}</span>
                  </div>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {list.length === 0 && <p className="mt-10 opacity-60">Corporate projects coming soon.</p>}
      </LayoutGroup>
      <AnimatePresence>
        {box !== null && list[box] && (
          <motion.div role="dialog" aria-modal aria-label={list[box].name} className="fixed inset-0 z-[70] flex flex-col bg-primary-deep/97 p-5 text-cream backdrop-blur md:p-10"
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
            <div className="flex items-center justify-between">
              <div><p className="eyebrow text-accent">{list[box].category}</p><p className="mt-1 font-display text-4xl">{list[box].name}</p></div>
              <button onClick={() => setBox(null)} aria-label="Close" className="flex h-12 w-12 items-center justify-center border border-cream/25 transition-colors hover:bg-cream hover:text-ink"><X /></button>
            </div>
            <div className="relative mt-6 flex flex-1 items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img key={list[box].slug} src={list[box].img} alt={list[box].name} className="max-h-full max-w-full object-contain" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} />
              </AnimatePresence>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <button onClick={() => setBox((box - 1 + list.length) % list.length)} aria-label="Previous" className="flex h-12 w-12 items-center justify-center border border-cream/25 hover:bg-cream hover:text-ink"><ArrowLeft /></button>
              <span className="eyebrow text-cream/60">{box + 1} / {list.length}</span>
              <Link to="/portfolio/$slug" params={{ slug: list[box].slug }} className="link-draw eyebrow">Open case study</Link>
              <button onClick={() => setBox((box + 1) % list.length)} aria-label="Next" className="flex h-12 w-12 items-center justify-center border border-cream/25 hover:bg-cream hover:text-ink"><ArrowRight /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function ClientMarquee() {
  const row = [...clientLogos, ...clientLogos];
  return (
    <section className="overflow-hidden bg-cream py-28 md:py-36">
      <Container className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3"><SectionLabel n="07">Clients</SectionLabel></div>
        <Reveal className="md:col-span-9"><p className="font-display text-3xl leading-[1.1] md:text-5xl">We genuinely believe that a seamless execution, process and excellent service delivery is the ultimate <em className="text-accent">empowering tool</em> when it comes to the commercial success of a construction project.</p></Reveal>
      </Container>
      <div className="relative mt-20 border-y border-ink/10 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <ul className="marquee flex w-max hover:[animation-play-state:paused]">
          {row.map((l, i) => (
            <li key={i} className="flex h-32 w-64 shrink-0 items-center justify-center border-r border-ink/10 px-10 grayscale transition duration-500 hover:grayscale-0" aria-hidden={i >= clientLogos.length}>
              <img src={l.src} alt={l.name} loading="lazy" className="max-h-12 w-auto object-contain opacity-60 mix-blend-multiply transition-opacity hover:opacity-100" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="grain relative overflow-hidden bg-primary-deep text-cream">
      <RevealImage src={mood.p5} alt="" className="absolute inset-0 opacity-45" />
      <div className="absolute inset-0 bg-hero" aria-hidden />
      <Container className="relative py-32 md:py-48">
        <SectionLabel n="08" light>Start a project</SectionLabel>
        <h2 className="mt-8 max-w-5xl text-6xl md:text-8xl xl:text-9xl">Let's build something <em className="text-accent">unforgettable.</em></h2>
        <div className="mt-12 flex flex-wrap gap-3">
          <SweepButton to="/contact" variant="gold" magnetic>Request a Quote</SweepButton>
          <SweepButton to="/portfolio" variant="outline-light">See Our Work</SweepButton>
        </div>
      </Container>
    </section>
  );
}
