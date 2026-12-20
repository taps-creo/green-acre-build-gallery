import type { ServiceIconKind } from "@/lib/site-data";

const paths: Record<ServiceIconKind, string[]> = {
  stand: ["M6 40V14h36v26", "M6 14l6-6h24l6 6", "M18 40V26h12v14", "M6 22h36"],
  stage: ["M4 38h40", "M8 38V30h32v8", "M14 30V10h20v20", "M18 16h12M18 22h8"],
  activation: ["M8 40V22a16 16 0 0132 0v18", "M16 40V24a8 8 0 0116 0v16", "M4 40h40"],
  joinery: ["M8 8h32v32H8z", "M8 20h32M8 30h32", "M24 8v12"],
  kitchen: ["M6 18h36v22H6z", "M6 26h36", "M18 18v22M30 18v22", "M12 8h8v10h-8z"],
  cnc: ["M8 8h32v8H8z", "M24 16v12", "M20 28h8l-4 6z", "M6 40h36"],
  pm: ["M10 6h28v36H10z", "M16 16l3 3 6-6", "M16 28l3 3 6-6", "M30 17h4M30 29h4"],
};

/** Line icon that draws itself; re-draws on card hover. */
export function ServiceIcon({ kind }: { kind: ServiceIconKind }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-12 w-12 text-primary"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {paths[kind].map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          strokeDasharray="1"
          className="group-hover:[animation:redraw_0.9s_ease_both]"
          style={{ animationDelay: `${i * 0.12}s` }}
        />
      ))}
    </svg>
  );
}
