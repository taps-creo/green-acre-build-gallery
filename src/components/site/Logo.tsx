import { cn } from "@/lib/utils";

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("flex items-baseline gap-2 font-display leading-none", light ? "text-primary-foreground" : "text-primary", className)}>
      <span className="text-xl font-bold tracking-[-0.04em]">GREEN ACRE</span>
      <span className={cn("text-[0.6rem] tracking-[0.4em]", light ? "text-accent" : "text-muted-foreground")}>DESIGNS</span>
    </span>
  );
}
