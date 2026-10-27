import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./motion";

type Variant = "primary" | "ghost" | "gold" | "light";
const styles: Record<Variant, string> = {
  primary: "bg-primary text-primary-foreground before:bg-accent hover:text-accent-foreground",
  gold: "bg-accent text-accent-foreground before:bg-cream",
  ghost: "border border-current text-foreground before:bg-foreground hover:text-background",
  light: "border border-primary-foreground/60 text-primary-foreground before:bg-primary-foreground hover:text-primary",
};

export function SweepButton({ to, children, variant = "primary", magnetic = false, className, type, onClick, disabled }: {
  to?: string; children: ReactNode; variant?: Variant; magnetic?: boolean; className?: string; type?: "button" | "submit"; onClick?: () => void; disabled?: boolean;
}) {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);
  const addRipple = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRipples((p) => [...p, { x: e.clientX - r.left, y: e.clientY - r.top, id }]);
    setTimeout(() => setRipples((p) => p.filter((q) => q.id !== id)), 600);
  };
  const cls = cn(
    "group relative isolate inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-3.5 font-display text-sm font-medium tracking-tight transition-[color,transform] duration-500 active:scale-95 disabled:opacity-60",
    "before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)] hover:before:scale-x-100",
    styles[variant], className,
  );
  const inner = (
    <>
      {children}
      {variant !== "ghost" && variant !== "light" ? <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" /> : null}
      {ripples.map((r) => (
        <span key={r.id} className="pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-current opacity-30" style={{ left: r.x, top: r.y }} />
      ))}
    </>
  );
  const el = to ? (
    <Link to={to} className={cls} onClick={addRipple}>{inner}</Link>
  ) : (
    <button type={type ?? "button"} className={cls} onClick={(e) => { addRipple(e); onClick?.(); }} disabled={disabled}>{inner}</button>
  );
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}
