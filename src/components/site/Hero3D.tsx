import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const FOREST = "#1F3D2B", GOLD = "#C8A96A", CREAM = "#F7F5F0", OAK = "#B88A5A";

function Panels({ reduce }: { reduce: boolean }) {
  const group = useRef<THREE.Group>(null);
  const panels = useMemo(() => {
    const out: { pos: [number, number, number]; h: number; color: string; phase: number }[] = [];
    const palette = [FOREST, CREAM, OAK, FOREST, CREAM, GOLD];
    for (let x = -4; x <= 4; x++)
      for (let z = -3; z <= 3; z++) {
        const seed = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453;
        const r = seed - Math.floor(seed);
        if (r < 0.25) continue;
        out.push({ pos: [x * 1.1, 0, z * 1.1], h: 0.4 + r * 3.2, color: palette[Math.floor(r * 97) % palette.length], phase: r * 6.28 });
      }
    return out;
  }, []);
  const refs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state, raw) => {
    const dt = Math.min(raw, 0.05);
    const g = group.current;
    if (!g) return;
    if (!reduce) g.rotation.y += dt * 0.06;
    const tx = state.pointer.y * 0.25, tz = -state.pointer.x * 0.25;
    g.rotation.x += (tx + 0.1 - g.rotation.x) * (1 - Math.exp(-3 * dt));
    g.rotation.z += (tz - g.rotation.z) * (1 - Math.exp(-3 * dt));
    if (!reduce) {
      const t = state.clock.elapsedTime;
      refs.current.forEach((m, i) => {
        if (!m) return;
        const p = panels[i];
        const s = 1 + Math.sin(t * 0.6 + p.phase) * 0.12;
        m.scale.y = s;
        m.position.y = (p.h * s) / 2;
      });
    }
  });

  return (
    <group ref={group} position={[0, -1.6, 0]}>
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[14, 11]} />
        <meshStandardMaterial color="#e9e5da" roughness={0.9} />
      </mesh>
      {panels.map((p, i) => (
        <mesh key={i} ref={(m) => { refs.current[i] = m; }} position={[p.pos[0], p.h / 2, p.pos[2]]} castShadow receiveShadow>
          <boxGeometry args={[0.95, p.h, 0.12 + (i % 3) * 0.3]} />
          <meshStandardMaterial color={p.color} roughness={p.color === GOLD ? 0.3 : 0.65} metalness={p.color === GOLD ? 0.6 : 0} />
        </mesh>
      ))}
    </group>
  );
}

export default function Hero3D({ reduce }: { reduce: boolean }) {
  return (
    <Canvas shadows dpr={[1, 1.75]} camera={{ position: [7, 6, 9], fov: 38 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.7} />
      <hemisphereLight args={[CREAM, FOREST, 0.6]} />
      <directionalLight position={[6, 10, 4]} intensity={1.8} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8} />
      <fog attach="fog" args={[CREAM, 12, 24]} />
      <Panels reduce={reduce} />
    </Canvas>
  );
}
