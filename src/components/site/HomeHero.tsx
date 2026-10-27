import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { homeHero, projects } from "@/lib/site-data";

const FADE: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
};

// Real project photos for the marquee band.
const marqueeSlugs = ["segen", "ngrt", "bac", "gibela", "artmar"];
const marqueeImages = marqueeSlugs.flatMap(
  (slug) => projects.find((p) => p.slug === slug)!.gallery.slice(0, 3),
);
// Duplicated so the loop is seamless.
const loopImages = [...marqueeImages, ...marqueeImages];

function TitleLine({ words, goldLast }: { words: string[]; goldLast?: boolean }) {
  return (
    <span className="home-hero-title-line" aria-hidden="true">
      {words.map((word, i) => (
        <motion.span key={i} variants={FADE} className="home-hero-word">
          {goldLast && i === words.length - 1 ? <em className="home-hero-gold">{word}</em> : word}
          {i < words.length - 1 ? " " : null}
        </motion.span>
      ))}
    </span>
  );
}

export function HomeHero() {
  const reduce = useReducedMotion();
  const initial = reduce ? false : "hidden";

  return (
    <section className="home-hero" aria-label="Green Acre Designs">
      <div className="home-hero-inner">
        <motion.p initial={initial} animate="show" variants={FADE} className="home-hero-eyebrow">
          Since 2012
        </motion.p>
        <motion.h1
          initial={initial}
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}
          className="home-hero-title"
          aria-label="We Don't Just Build Stands. We Build Experiences."
        >
          <TitleLine words={["We", "Don't", "Just", "Build", "Stands."]} />
          <TitleLine words={["We", "Build", "Experiences."]} goldLast />
        </motion.h1>
        <motion.p
          initial={initial}
          animate="show"
          variants={FADE}
          transition={{ delay: 0.5 }}
          className="home-hero-body"
        >
          {homeHero.body}
        </motion.p>
        <motion.div
          initial={initial}
          animate="show"
          variants={FADE}
          transition={{ delay: 0.65 }}
          className="home-hero-actions"
        >
          <Link to="/contact" className="home-hero-btn home-hero-btn-primary">
            <span>Request a Quote</span>
            <ArrowRight className="home-hero-btn-arrow" size={16} strokeWidth={2} />
          </Link>
          <Link to="/portfolio" className="home-hero-btn home-hero-btn-secondary">
            <span>See Our Work</span>
            <ArrowRight className="home-hero-btn-arrow" size={16} strokeWidth={2} />
          </Link>
        </motion.div>
      </div>

      {/* Infinite marquee of real project photos along the bottom. */}
      <div className="home-hero-marquee" aria-hidden="true">
        <div className="home-hero-marquee-track">
          {loopImages.map((src, i) => (
            <div key={i} className="home-hero-marquee-card">
              <img src={src} alt="" loading="lazy" decoding="async" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
