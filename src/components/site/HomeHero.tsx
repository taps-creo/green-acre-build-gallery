import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { homeHero } from "@/lib/site-data";
import { SweepButton } from "./Buttons";

const lines = ["We Don't Just", "Build Stands.", "We Build", "Experiences."];

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const mobile = useIsMobile();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (value) => value * 0.08);

  return (
    <section ref={ref} className="home-hero" aria-label="Green Acre Designs">
      <div className="home-hero-grid">
        <div className="home-hero-copy">
          <p className="home-hero-eyebrow">Since 2012</p>
          <h1 className="home-hero-title" aria-label="We Don't Just Build Stands. We Build Experiences.">
            {lines.map((line, index) => (
              <span key={line} aria-hidden="true" className={`home-hero-line home-hero-line-${index}${index > 1 ? " italic text-accent-text" : ""}`}>
                <span>{line}</span>
              </span>
            ))}
          </h1>
          <div className="home-hero-details">
            <p className="home-hero-body">{homeHero.body}</p>
            <div className="home-hero-actions">
              <SweepButton to="/contact" variant="gold" className="home-hero-primary">Request a Quote</SweepButton>
              <SweepButton to="/portfolio" variant="text" className="home-hero-secondary">See Our Work</SweepButton>
            </div>
          </div>
        </div>
        <div className="home-hero-visual">
          <motion.div className="home-hero-parallax" style={reduce || mobile ? undefined : { y }}>
            <img src={homeHero.image} alt={homeHero.alt} width={768} height={1024} fetchPriority="high" decoding="async" className="home-hero-image" />
          </motion.div>
        </div>
      </div>
      <a href="#home-about" aria-label="Scroll to About Green Acre" className="home-hero-scroll"><ArrowDown size={24} strokeWidth={1.2} /></a>
    </section>
  );
}