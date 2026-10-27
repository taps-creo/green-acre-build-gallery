import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { homeHero, projects } from "@/lib/site-data";

const SPRING = { type: "spring", stiffness: 150, damping: 22, mass: 0.9 } as const;

const fanProjects = ["segen", "ngrt", "bac", "gibela", "artmar"].map(
  (slug) => projects.find((p) => p.slug === slug)!,
);

/** Position of a card relative to the centre card, in the range -2..2. */
function slotOf(index: number, centre: number): number {
  const r = (((index - centre) % 5) + 5) % 5;
  return r <= 2 ? r : r - 5;
}

function FanCard({ project, slot, reduce, desktop }: {
  project: (typeof fanProjects)[number];
  slot: number;
  reduce: boolean;
  desktop: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const hidden = !desktop && Math.abs(slot) > 1;
  const spacing = desktop ? 104 : 84;
  const rotate = slot * (desktop ? 8 : 11);
  const drop = Math.abs(slot) * (desktop ? 14 : 8);
  return (
    <motion.div
      className="hero-fan-slot"
      style={{ zIndex: hidden ? 0 : 5 - Math.abs(slot), pointerEvents: hidden ? "none" : "auto" }}
      initial={reduce ? false : { opacity: 0, y: 90, x: 0, rotate: 0 }}
      animate={{
        opacity: hidden ? 0 : 1,
        x: slot * spacing,
        y: drop,
        rotate,
        scale: hidden ? 0.8 : 1,
      }}
      transition={reduce ? { duration: 0 } : SPRING}
    >
      <Link
        to="/portfolio/$slug"
        params={{ slug: project.slug }}
        className="hero-fan-card"
        aria-label={`View the ${project.name} ${project.category.toLowerCase()} project`}
        tabIndex={hidden ? -1 : undefined}
        aria-hidden={hidden || undefined}
      >
        {!loaded && <span className="hero-fan-skeleton shimmer" aria-hidden="true" />}
        <img
          src={project.img}
          alt={`${project.name} ${project.category.toLowerCase()} by Green Acre Designs`}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          ref={(img) => { if (img?.complete && img.naturalWidth > 0) setLoaded(true); }}
          className={loaded ? "is-loaded" : ""}
        />
        <span className="hero-fan-label">
          <span className="hero-fan-name">{project.name}</span>
          <span className="hero-fan-cat">{project.category}</span>
        </span>
      </Link>
    </motion.div>
  );
}

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const mobile = useIsMobile();
  const { scrollY } = useScroll();
  // The fan drifts up slightly as the page scrolls, a subtle parallax.
  const fanY = useTransform(scrollY, [0, 700], [0, -40]);
  const [centre, setCentre] = useState(2);

  // On phones the fan slowly rotates so each project takes the centre.
  useEffect(() => {
    if (!mobile || reduce) return;
    const id = setInterval(() => setCentre((c) => (c + 1) % fanProjects.length), 3400);
    return () => clearInterval(id);
  }, [mobile, reduce]);

  const activeCentre = mobile ? centre : 2;

  return (
    <section ref={ref} className="home-hero" aria-label="Green Acre Designs">
      <div className="home-hero-inner">
        <p className="home-hero-eyebrow">Since 2012</p>
        <h1 className="home-hero-title" aria-label="We Don't Just Build Stands. We Build Experiences.">
          <span aria-hidden="true" className="home-hero-line home-hero-line-0"><span>We Don't Just Build Stands.</span></span>
          <span aria-hidden="true" className="home-hero-line home-hero-line-1"><span>We Build <em className="home-hero-gold">Experiences.</em></span></span>
        </h1>
        <p className="home-hero-body">{homeHero.body}</p>
        <div className="home-hero-actions">
          <Link to="/contact" className="home-hero-btn home-hero-btn-primary">
            <span>Request a Quote</span>
            <ArrowRight className="home-hero-btn-arrow" size={16} strokeWidth={2} />
          </Link>
          <Link to="/portfolio" className="home-hero-btn home-hero-btn-secondary">
            <span>See Our Work</span>
            <ArrowRight className="home-hero-btn-arrow" size={16} strokeWidth={2} />
          </Link>
        </div>
        <motion.div className="home-hero-fan" style={reduce || mobile ? undefined : { y: fanY }}>
          {fanProjects.map((project, i) => (
            <FanCard key={project.slug} project={project} slot={slotOf(i, activeCentre)} reduce={!!reduce} desktop={!mobile} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
