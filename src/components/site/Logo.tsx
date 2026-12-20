import logoDark from "@/assets/logo-dark.svg";
import logoLight from "@/assets/logo-light.svg";
import { cn } from "@/lib/utils";

/** Official Green Acre Designs logo. `light` = white lettering for dark backgrounds. */
export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <img
      src={light ? logoLight : logoDark}
      alt="Green Acre Designs"
      width={325}
      height={100}
      className={cn("h-12 w-auto md:h-14", className)}
    />
  );
}
