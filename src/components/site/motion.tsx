import { useIsMobile } from "@/hooks/use-mobile";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  animate,
} from "framer-motion";
import { useHydrated } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

// Media preferences are unknown on the server. Keep the first client render identical.
export function useHydratedReducedMotion() {
  const hydrated = useHydrated();
  const reduce = useReducedMotion();
  return hydrated && !!reduce;
}

/** Scroll reveal. Content stays visible before hydration / without JS. */
export function Reveal({
  children,
  className,
  delay = 0,
  blur = false,
  y = 32,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  blur?: boolean;
  y?: number;
  immediate?: boolean;
}) {
  const hydrated = useHydrated();
  const reduce = useReducedMotion();
  if (!hydrated || reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: blur ? "blur(10px)" : "blur(0px)" }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0, filter: "blur(0px)" } }
        : { whileInView: { opacity: 1, y: 0, filter: "blur(0px)" } })}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Character-by-character staggered rise. */
export function KineticText({
  text,
  className,
  delay = 0,
  charClassName,
}: {
  text: string;
  className?: string;
  delay?: number;
  charClassName?: string;
}) {
  const hydrated = useHydrated();
  const reduce = useReducedMotion();
  if (!hydrated || reduce) return <span className={className}>{text}</span>;
  const words = text.split(" ");
  let idx = 0;
  return (
    <span className={className} aria-label={text}>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
          {w.split("").map((c) => {
            const i = idx++;
            return (
              <span
                key={i}
                className="inline-block overflow-x-clip overflow-y-clip px-[0.2em] pb-[0.15em] pt-[0.12em] -mx-[0.2em] -my-[0.12em] align-bottom [overflow-clip-margin:0.2em]"
              >
                <motion.span
                  className={cn("inline-block", charClassName)}
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.8, delay: delay + i * 0.03, ease: EASE }}
                >
                  {c}
                </motion.span>
              </span>
            );
          })}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.8, ease: EASE, onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, reduce, to]);
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}

/** Image parallax inside an overflow-hidden frame. speed 0.8 = moves at 0.8x scroll. */
export function ParallaxImage({
  src,
  alt,
  className,
  speed = 0.8,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  speed?: number;
  eager?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const hydrated = useHydrated();
  const reduce = useHydratedReducedMotion() || isMobile;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const range = (1 - speed) * 100;
  const y = useTransform(scrollYProgress, [0, 1], [`-${range / 2}%`, `${range / 2}%`]);
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        style={!hydrated || reduce ? {} : { y, scale: 1 + range / 100 }}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}

/** Magnetic pull toward cursor. */
export function Magnetic({
  children,
  strength = 0.35,
}: {
  children: ReactNode;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  return (
    <motion.div
      ref={ref}
      className="inline-block"
      style={{ x, y }}
      onMouseMove={(e) => {
        if (reduce || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

export function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn("shimmer rounded-sm", className)} aria-hidden />;
}

/** Image that wipes up into view (clip-path) with a gentle scale settle and parallax. */
export function RevealImage({
  src,
  alt,
  className,
  caption,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const hydrated = useHydrated();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const animated = hydrated && !reduce;
  return (
    <figure ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div
        className="absolute inset-0"
        initial={animated ? { clipPath: "inset(100% 0 0 0)" } : false}
        whileInView={{ clipPath: "inset(0% 0 0 0)" }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
      >
        <motion.img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          style={animated ? { y, scale: 1.14 } : {}}
          className="h-full w-full object-cover"
        />
      </motion.div>
      {caption && (
        <figcaption className="eyebrow absolute bottom-4 left-4 bg-cream/90 px-3 py-1.5 text-ink">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
