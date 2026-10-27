import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { homeHero, projects } from "@/lib/site-data";

const EASE = [0.22, 1, 0.36, 1] as const;

// Centre card first, then outward: Segen, NGRT, BAC, Gibela, Artmar.
const fanOrder = ["segen", "ngrt", "bac", "gibela", "artmar"];
const fan = fanOrder
  .map((slug) => projects.find((p) => p.slug === slug)!)
  .map((p, i) => ({
    project: p,
    // Final fan pose: index 2 is the upright centre card.
    rotate: (i - 2) * 8,
    drop: Math.abs(i - 2) * 22,
    delay: Math.abs(i - 2) * 0.08,
  }));

function FanCard({ card, index, reduce }: { card: (typeof fan)[number]; index: number; reduce: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const { project, rotate, drop, delay } = card;
  return (
    <motion.div
      className="hero-fan-slot"
      style={{ zIndex: 5 - Math.abs(index - 2) }}
      initial={reduce ? false : { x: `${(2 - index) * 100}%`, rotate: 0, y: 0 }}
      animate={{ x: "0%", rotate, y: drop }}
      transition={reduce ? { duration: 0 } : { duration: 1.2, delay, ease: EASE }}
    >
      <Link
        to="/portfolio/$slug"
        params={{ slug: project.slug }}
        className="hero-fan-card"
        aria-label={`View the ${project.name} ${project.category.toLowerCase()} project`}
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
  // The fan drifts up slower than the text for a subtle parallax.
  const fanY = useTransform(scrollY, [0, 700], [0, 40]);

  // Mobile shows three cards in a shallower fan, centre card on top.
  const visible = mobile ? fan.slice(1, 4).map((c) => ({ ...c, rotate: c.rotate / 2, drop: Math.abs(fan.indexOf(c) - 2) * 12 })) : fan;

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
          {visible.map((card) => (
            <FanCard key={card.project.slug} card={card} index={fan.indexOf(card)} reduce={!!reduce} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
