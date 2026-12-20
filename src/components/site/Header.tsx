import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { contact } from "@/lib/site-data";
import { Logo } from "./Logo";
import { SweepButton } from "./Buttons";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/portfolio", label: "Projects" },
  { to: "/contact", label: "Contact" },
] as const;

/** A light header keeps the official dark logo legible over all page images. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const light = false;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 bg-background/90 backdrop-blur-xl transition-all duration-500",
          scrolled && !open ? "border-b bg-cream/85 py-2 backdrop-blur-xl" : "py-5",
        )}
      >
        <div className="mx-auto flex max-w-[1680px] items-center justify-between px-5 md:px-10">
          <Link to="/" aria-label="Green Acre Designs home" className="relative z-50">
            <Logo
              light={light}
              className={cn(
                "transition-all duration-500",
                scrolled ? "h-10 md:h-11" : "h-12 md:h-14",
              )}
            />
          </Link>
          <nav
            aria-label="Main"
            className={cn("hidden items-center gap-10 lg:flex", light ? "text-cream" : "text-ink")}
          >
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                className="link-draw eyebrow"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:block">
            <SweepButton to="/contact" variant={light ? "gold" : "ink"} magnetic>
              Request a Quote
            </SweepButton>
          </div>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="relative z-50 flex h-11 w-11 items-center justify-center lg:hidden"
          >
            <span
              className={cn(
                "absolute h-px w-7 transition-all duration-500",
                light ? "bg-cream" : "bg-ink",
                open ? "rotate-45" : "-translate-y-1.5",
              )}
            />
            <span
              className={cn(
                "absolute h-px w-7 transition-all duration-500",
                light ? "bg-cream" : "bg-ink",
                open ? "-rotate-45" : "translate-y-1.5",
              )}
            />
          </button>
        </div>
        <motion.div
          className="absolute bottom-0 left-0 h-px w-full origin-left bg-accent"
          style={{ scaleX: progress }}
        />
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-end bg-background px-6 pb-12 text-foreground lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.07, duration: 0.6 }}
                  className="border-b border-border py-3"
                >
                  <Link to={l.to} className="flex items-baseline gap-4 font-display text-5xl">
                    <span className="eyebrow text-accent-text">0{i + 1}</span>
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-10 space-y-6"
            >
              <SweepButton to="/contact" variant="gold">
                Request a Quote
              </SweepButton>
              <p className="eyebrow text-muted-foreground">{contact.phone}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
