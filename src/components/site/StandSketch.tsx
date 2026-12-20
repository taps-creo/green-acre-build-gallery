import { useEffect, useRef } from "react";
import { SKETCH_PATHS } from "./stand-sketch-paths";
import sketchImg from "@/assets/stand-sketch.webp";

// Architectural pen sketch of a stand that draws itself line by line, then tilts with the pointer or finger.
export function StandSketch({ reduce }: { reduce: boolean }) {
  const total = SKETCH_PATHS.length;
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    const stage = svg?.parentElement;
    if (!svg || !stage || reduce) return;
    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0,
      raf = 0,
      last = performance.now();
    const set = (x: number, y: number) => {
      const r = stage.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((x - r.left) / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((y - r.top) / r.height) * 2 - 1));
    };
    const onMove = (e: PointerEvent) => set(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) set(t.clientX, t.clientY);
    };
    const reset = () => {
      tx = 0;
      ty = 0;
    };
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const k = 1 - Math.exp(-6 * dt);
      cx += (tx - cx) * k;
      cy += (ty - cy) * k;
      svg.style.transform = `perspective(1100px) rotateY(${cx * 16}deg) rotateX(${-cy * 9}deg) translate3d(${cx * 10}px, ${cy * 6}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    stage.addEventListener("touchstart", onTouch, { passive: true });
    stage.addEventListener("touchmove", onTouch, { passive: true });
    stage.addEventListener("touchend", reset);
    document.documentElement.addEventListener("pointerleave", reset);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      stage.removeEventListener("touchstart", onTouch);
      stage.removeEventListener("touchmove", onTouch);
      stage.removeEventListener("touchend", reset);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, [reduce]);

  return (
    <svg
      ref={ref}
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
