import { Link } from "@tanstack/react-router";
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { clientLogos, processSteps, projects, services, type Category } from "@/lib/site-data";
import { KineticText, Reveal } from "./motion";
import { ServiceIcon } from "./ServiceIcon";
import { SweepButton } from "./Buttons";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto max-w-[1600px] px-5 md:px-10", className)}>{children}</div>;
}

export function PageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: string; intro?: string; image?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const reduce = useReducedMotion();
  return (
    <section ref={ref} className="relative overflow-hidden pb-16 pt-40 md:pb-24 md:pt-52">
      {image && (
        <motion.div style={reduce ? undefined : { y }} className="absolute inset-0 -z-10">
          <img src={image} alt="" className="h-full w-full object-cover opacity-[0.12]" />
        </motion.div>
      )}
      <Container>
        <p className="eyebrow text-primary">{eyebrow}</p>
        <h1 className="mt-6 text-6xl font-bold text-foreground md:text-8xl lg:text-[10rem]"><KineticText text={title} /></h1>
        {intro && <Reveal delay={0.3}><p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{intro}</p></Reveal>}
      </Container>
    </section>
  );
}

function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  return (
    <motion.div
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
      }}
      onMouseLeave={() => { rx.set(0); ry.set(0); }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ServicesGrid() {
  return (
    <section className="py-24 md:py-36">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-primary">What We Do</p>
            <h2 className="mt-4 text-5xl font-bold md:text-7xl">Our Services</h2>
          </div>
          <SweepButton to="/services" variant="ghost">All services</SweepButton>
        </div>
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 0.08} blur className={i === 0 ? "lg:col-span-2" : ""}>
              <TiltCard className="h-full">
                <Link to="/services" hash={s.slug} className="group relative flex h-full flex-col rounded-sm bg-card p-8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                  <span aria-hidden className="pointer-events-none absolute inset-0 rounded-sm border border-border" />
                  <span aria-hidden className="pointer-events-none absolute inset-0 rounded-sm border border-accent [clip-path:inset(0_100%_100%_0)] transition-[clip-path] duration-700 group-hover:[clip-path:inset(0_0_0_0)]" />
                  <div className="transition-transform duration-500 group-hover:scale-105"><ServiceIcon kind={s.icon} /></div>
                  <h3 className="mt-10 text-2xl font-semibold leading-tight">{s.title}</h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                  <span className="mt-8 flex items-center gap-2 font-display text-sm text-primary">
                    <span className="opacity-0 transition-all duration-500 -translate-x-3 group-hover:translate-x-0 group-hover:opacity-100">Explore</span>
                    <ArrowRight className="h-4 w-4 -translate-x-16 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                  </span>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** Pinned scrollytelling via sticky + scroll progress. */
export function ProcessScrolly() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  const line = useTransform(scrollYProgress, [0, 1], [0, 1]);
  useEffect(() => scrollYProgress.on("change", (v) => setActive(Math.min(processSteps.length - 1, Math.floor(v * processSteps.length)))), [scrollYProgress]);

  return (
    <section ref={ref} className="relative bg-ink text-cream" style={{ height: reduce ? "auto" : `${processSteps.length * 80 + 40}vh` }}>
      <div className={cn("flex min-h-screen flex-col overflow-hidden", !reduce && "sticky top-0 h-screen")}>
        {processSteps.map((s, i) => (
          <motion.img key={s.n} src={s.img} alt="" loading="lazy" aria-hidden
            className="absolute inset-0 h-full w-full object-cover"
            animate={{ opacity: i === active ? 0.35 : 0, scale: i === active ? 1 : 1.12 }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }} />
        ))}
        <div className="absolute inset-0 bg-rise" aria-hidden />
        <Container className="relative flex flex-1 flex-col justify-center py-24">
          <p className="eyebrow text-accent">Process</p>
          <h2 className="mt-4 max-w-4xl text-5xl font-bold md:text-7xl">From Concept to Completion</h2>
          <p className="mt-6 max-w-lg text-lg opacity-75">Every standout project follows a process that guarantees results.</p>
          <div className="relative mt-16">
            <div className="absolute left-0 right-0 top-3 hidden h-px bg-cream/20 md:block" />
            <motion.div className="absolute left-0 right-0 top-3 hidden h-px origin-left bg-accent md:block" style={{ scaleX: reduce ? 1 : line }} />
            <ol className="grid gap-8 md:grid-cols-5">
              {processSteps.map((s, i) => (
                <li key={s.n} className={cn("relative transition-opacity duration-700", reduce || i <= active ? "opacity-100" : "opacity-35")}>
                  <span className={cn("block h-6 w-6 rounded-full border-2 transition-colors duration-500", reduce || i <= active ? "border-accent bg-accent" : "border-cream/40 bg-ink")} />
                  <p className="mt-6 font-display text-sm text-accent">{s.n}</p>
                  <h3 className="mt-2 text-2xl font-semibold">{s.title}</h3>
                  <p className="mt-3 text-sm opacity-75">{s.desc}</p>
                </li>
              ))}
            </ol>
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

  return (
    <>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
            className={cn("relative rounded-full px-5 py-2.5 font-display text-sm transition-colors", filter === f ? "text-primary-foreground" : "text-foreground hover:bg-secondary")}>
            {filter === f && <motion.span layoutId="pill" className="absolute inset-0 -z-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 400, damping: 35 }} />}
            <span className="relative">{f}</span>
          </button>
        ))}
      </div>
      <LayoutGroup>
        <motion.ul layout className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.li key={p.slug} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.5 }} className="mb-5 break-inside-avoid">
                <button data-cursor="view" onClick={() => setBox(i)} aria-label={`Open ${p.name} project`} className={cn("group relative block w-full overflow-hidden rounded-sm", p.tall ? "aspect-[3/4]" : "aspect-[4/3]")}>
                  {!loaded[p.slug] && <div className="shimmer absolute inset-0" aria-hidden />}
                  <img src={p.img} alt={`${p.name} — ${p.category} by Green Acre Designs`} loading="lazy" onLoad={() => setLoaded((l) => ({ ...l, [p.slug]: true }))} className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110" />
                  <div className="absolute inset-0 translate-y-1/3 bg-rise opacity-60 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-left text-cream">
                    <div className="translate-y-3 transition-transform duration-500 group-hover:translate-y-0">
                      <p className="eyebrow text-accent">{p.category}</p>
                      <p className="mt-2 font-display text-3xl font-semibold tracking-tight">{p.name}</p>
                    </div>
                    <ArrowUpRight className="h-6 w-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </div>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {list.length === 0 && <p className="text-muted-foreground">Corporate projects coming soon.</p>}
      </LayoutGroup>
      <AnimatePresence>
        {box !== null && list[box] && (
          <motion.div role="dialog" aria-modal aria-label={list[box].name} className="fixed inset-0 z-[70] flex flex-col bg-ink/95 p-5 text-cream backdrop-blur md:p-10"
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
            <div className="flex items-center justify-between">
              <div><p className="eyebrow text-accent">{list[box].category}</p><p className="font-display text-3xl font-semibold">{list[box].name}</p></div>
              <button onClick={() => setBox(null)} aria-label="Close" className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/30 hover:bg-cream hover:text-ink"><X /></button>
            </div>
            <div className="relative mt-6 flex flex-1 items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img key={list[box].slug} src={list[box].img} alt={list[box].name} className="max-h-full max-w-full object-contain" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} />
              </AnimatePresence>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <button onClick={() => setBox((box - 1 + list.length) % list.length)} aria-label="Previous" className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/30 hover:bg-cream hover:text-ink"><ArrowLeft /></button>
              <Link to="/portfolio/$slug" params={{ slug: list[box].slug }} className="link-draw font-display text-sm">View project</Link>
              <button onClick={() => setBox((box + 1) % list.length)} aria-label="Next" className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/30 hover:bg-cream hover:text-ink"><ArrowRight /></button>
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
    <section className="overflow-hidden border-y py-24">
      <Container>
        <Reveal><p className="max-w-4xl font-display text-2xl leading-snug tracking-tight md:text-4xl">We genuinely believe that a seamless execution, process and excellent service delivery is the ultimate empowering tool when it comes to the commercial success of a construction project.</p></Reveal>
      </Container>
      <div className="relative mt-16 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <ul className="marquee flex w-max gap-6 hover:[animation-play-state:paused]">
          {row.map((l, i) => (
            <li key={i} className="flex h-24 w-52 shrink-0 items-center justify-center rounded-sm bg-card px-6 grayscale transition duration-500 hover:grayscale-0" aria-hidden={i >= clientLogos.length}>
              <img src={l.src} alt={l.name} loading="lazy" className="max-h-14 w-auto object-contain opacity-70 transition-opacity hover:opacity-100" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function AssemblingStand() {
  const reduce = useReducedMotion();
  const pieces = [
    { x: 10, y: 70, w: 100, h: 8 }, { x: 14, y: 20, w: 6, h: 50 }, { x: 100, y: 20, w: 6, h: 50 },
    { x: 10, y: 12, w: 100, h: 10 }, { x: 30, y: 34, w: 40, h: 28 }, { x: 78, y: 48, w: 18, h: 22 },
  ];
  return (
    <svg viewBox="0 0 120 84" className="w-full max-w-sm" aria-hidden>
      {pieces.map((p, i) => (
        <motion.rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx="1"
          className={i === 3 ? "fill-accent" : i === 4 ? "fill-cream/20 stroke-cream" : "fill-cream"} strokeWidth="0.5"
          initial={reduce ? false : { opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }}
          transition={{ delay: i * 0.25, duration: 0.6, ease: [0.16, 1, 0.3, 1], repeat: reduce ? 0 : Infinity, repeatDelay: 3, repeatType: "reverse" }} />
      ))}
    </svg>
  );
}

export function CtaBand() {
  return (
    <section className="bg-primary text-primary-foreground">
      <Container className="grid items-center gap-12 py-24 md:grid-cols-2 md:py-32">
        <div>
          <h2 className="text-5xl font-bold md:text-7xl">Let's build something <span className="text-accent">unforgettable.</span></h2>
          <div className="mt-10"><SweepButton to="/contact" variant="gold" magnetic>Request a Quote</SweepButton></div>
        </div>
        <div className="flex justify-center md:justify-end"><AssemblingStand /></div>
      </Container>
    </section>
  );
}
