import { SKETCH_PATHS } from "./stand-sketch-paths";
import sketchImg from "@/assets/stand-sketch.webp";

// Architectural pen sketch of a stand that draws itself line by line, then inks in.
export function StandSketch({ reduce }: { reduce: boolean }) {
  const total = SKETCH_PATHS.length;
  return (
    <svg
      className={`stand-sketch${reduce ? " is-static" : ""}`}
      viewBox="0 0 1152 768"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Design sketch of a two storey exhibition stand"
    >
      <image href={sketchImg} width="1152" height="768" className="stand-sketch-final" />
      <g transform="translate(0,768) scale(0.1,-0.1)">
        {SKETCH_PATHS.map((d, i) => (
          <path
            key={i}
            d={d}
            pathLength={1}
            fill="none"
            style={{ animationDelay: `${0.3 + (i / total) * 3.6}s, 4.6s` }}
          />
        ))}
      </g>
    </svg>
  );
}
