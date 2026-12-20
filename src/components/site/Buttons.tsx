import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./motion";

type Variant = "gold" | "ink" | "outline" | "outline-light" | "text";
const styles: Record<Variant, string> = {
  gold: "bg-accent text-accent-foreground before:bg-cream",
  ink: "bg-ink text-cream before:bg-accent hover:text-ink",
  outline:
    "border-2 border-ink bg-cream/80 text-ink shadow-sm backdrop-blur-sm before:bg-ink hover:text-cream",
  "outline-light": "border border-cream/35 text-cream before:bg-cream hover:text-ink",
  text: "text-ink before:hidden hover:text-accent-text underline underline-offset-8 decoration-ink/30 hover:decoration-accent-text",
};

export function SweepButton({
  to,
  children,
  variant = "ink",
  magnetic = false,
  className,
  type,
  onClick,
  disabled,
}: {
  to?: string;
  children: ReactNode;
  variant?: Variant;
  magnetic?: boolean;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}) {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);
  const addRipple = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRipples((p) => [...p, { x: e.clientX - r.left, y: e.clientY - r.top, id }]);
    setTimeout(() => setRipples((p) => p.filter((q) => q.id !== id)), 600);
  };
  const cls = cn(
    "group relative isolate inline-flex h-13 items-center gap-4 overflow-hidden px-7 font-mono text-[0.72rem] uppercase tracking-[0.16em] transition-[color,transform] duration-500 active:scale-[0.97] disabled:opacity-60",
    "before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)] hover:before:scale-y-100",
    styles[variant],
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      <span className="relative flex h-4 w-4 overflow-hidden">
        <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-500 group-hover:translate-x-full" />
        <ArrowRight className="absolute h-4 w-4 -translate-x-full transition-transform duration-500 group-hover:translate-x-0" />
      </span>
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-current opacity-30"
          style={{ left: r.x, top: r.y }}
        />
      ))}
    </>
  );
  const el = to ? (
    <Link to={to} className={cls} onClick={addRipple}>
      {inner}
    </Link>
  ) : (
    <button
      type={type ?? "button"}
      className={cls}
      onClick={(e) => {
        addRipple(e);
        onClick?.();
      }}
      disabled={disabled}
    >
      {inner}
    </button>
  );
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}
