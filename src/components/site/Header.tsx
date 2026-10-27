import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { SweepButton } from "./Buttons";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/portfolio", label: "Projects" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <>
      <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-500", scrolled ? "bg-background/75 py-3 backdrop-blur-xl border-b" : "py-6")}>
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 md:px-10">
          <Link to="/" aria-label="Green Acre Designs home" className="relative z-50"><Logo light={open} /></Link>
          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {links.map((l) => (
              <Link key={l.to} to={l.to} activeOptions={{ exact: l.to === "/" }} className="link-draw font-display text-sm text-foreground">{l.label}</Link>
            ))}
          </nav>
          <div className="hidden lg:block"><SweepButton to="/contact" magnetic>Request a Quote</SweepButton></div>
          <button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="relative z-50 flex h-11 w-11 items-center justify-center lg:hidden">
            <span className={cn("absolute h-0.5 w-7 transition-all duration-500", open ? "rotate-45 bg-primary-foreground" : "-translate-y-1.5 bg-foreground")} />
            <span className={cn("absolute h-0.5 w-7 transition-all duration-500", open ? "-rotate-45 bg-primary-foreground" : "translate-y-1.5 bg-foreground")} />
          </button>
        </div>
        <motion.div className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-accent" style={{ scaleX: progress }} />
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-end bg-primary px-6 pb-12 text-primary-foreground lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {links.map((l, i) => (
                <motion.div key={l.to} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.07, duration: 0.6 }}>
                  <Link to={l.to} className="font-display text-5xl font-bold tracking-tight">{l.label}</Link>
                </motion.div>
              ))}
            </nav>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-10">
              <SweepButton to="/contact" variant="gold">Request a Quote</SweepButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
