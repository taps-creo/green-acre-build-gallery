import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Lenis smooth scroll, skipped for reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    import("lenis").then(({ default: Lenis }) => {
      lenis = new Lenis({ lerp: 0.1 });
      const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    });
    return () => { cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);
  return null;
}

/** Branded first-visit loader. */
export function Loader() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("ga-loaded")) return;
    sessionStorage.setItem("ga-loaded", "1");
    setShow(true);
    const t = setTimeout(() => setShow(false), 1700);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-primary" exit={{ y: "-100%" }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
          <svg viewBox="0 0 320 60" className="w-72 text-primary-foreground" aria-label="Green Acre Designs">
            <text x="0" y="40" fill="none" stroke="currentColor" strokeWidth="1" className="font-display" fontSize="42" fontWeight="700" letterSpacing="-1.5" strokeDasharray="600" strokeDashoffset="600" style={{ animation: "draw 1.2s ease forwards" }}>GREEN ACRE</text>
            <motion.text x="2" y="58" fill="currentColor" className="font-display text-accent" fontSize="10" letterSpacing="6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>DESIGNS</motion.text>
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Desktop custom cursor: dot → ring over links, "View" over [data-cursor=view]. */
export function Cursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<"dot" | "ring" | "view">("dot");
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40 }), sy = useSpring(y, { stiffness: 500, damping: 40 });
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      const t = e.target as HTMLElement;
      setMode(t.closest("[data-cursor=view]") ? "view" : t.closest("a,button,[role=button],input,select,textarea") ? "ring" : "dot");
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);
  if (!enabled || reduce) return null;
  return (
    <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[90] mix-blend-difference">
      <div className={cn("flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-all duration-300",
        mode === "dot" && "h-2 w-2 bg-cream",
        mode === "ring" && "h-10 w-10 border border-cream",
        mode === "view" && "h-20 w-20 bg-cream")}>
        {mode === "view" && <span className="font-display text-xs font-medium text-ink">View</span>}
      </div>
    </motion.div>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 800);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lift transition-transform hover:-translate-y-1 active:scale-95">
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/** Route transition: green panel wipe + content rise. */
export function PageTransition({ children, k }: { children: React.ReactNode; k: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <div key={k}>
      <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-[80] origin-right bg-primary" initial={{ scaleX: 1 }} animate={{ scaleX: 0 }} transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }} />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}>
        {children}
      </motion.div>
    </div>
  );
}
