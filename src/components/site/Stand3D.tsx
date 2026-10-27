import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, RoundedBox, useTexture } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import logoUrl from "@/assets/logo-dark.svg";
import photoA from "@/assets/hero-strip/ngrt-1.webp";
import photoB from "@/assets/hero-strip/segen-2.webp";
import photoC from "@/assets/hero-strip/gibela-1.webp";

const INK = "#16282c";
const GOLD = "#ce9e51";
const WALL = "#f6f3ec";
const OAK = "#cdb48f";

function useSrgb(urls: string[]) {
  const tex = useTexture(urls);
  tex.forEach((t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
  });
  return tex;
}

function Panel({ map, w, h, ...props }: { map: THREE.Texture; w: number; h: number } & JSX.IntrinsicElements["group"]) {
  // Crop the photo to the panel ratio, like a printed fabric graphic.
  const img = map.image as { width: number; height: number } | undefined;
  if (img) {
    const ir = img.width / img.height;
    const pr = w / h;
    const t = map;
    if (ir > pr) {
      t.repeat.set(pr / ir, 1);
      t.offset.set((1 - pr / ir) / 2, 0);
    } else {
      t.repeat.set(1, ir / pr);
      t.offset.set(0, (1 - ir / pr) / 2);
    }
  }
  return (
    <group {...props}>
      <mesh>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial map={map} roughness={0.7} />
      </mesh>
      {/* thin gold frame line */}
      <mesh position={[0, -h / 2 - 0.03, 0.005]}>
        <planeGeometry args={[w, 0.03]} />
        <meshStandardMaterial color={GOLD} metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Stand({ reduce }: { reduce: boolean }) {
  const group = useRef<THREE.Group>(null);
  const intro = useRef(reduce ? 1 : 0);
  const [logo, a, b, c] = useSrgb([logoUrl, photoA, photoB, photoC]);

  useFrame((state, raw) => {
    const g = group.current;
    if (!g) return;
    const dt = Math.min(raw, 0.05);
    intro.current = Math.min(1, intro.current + dt * 0.55);
    const e = 1 - Math.pow(1 - intro.current, 3);
    const sway = reduce ? 0 : Math.sin(state.clock.elapsedTime * 0.25) * 0.12;
    const targetY = -0.55 + sway + state.pointer.x * 0.25 + (1 - e) * -1.2;
    const targetX = state.pointer.y * -0.05;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 4, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 4, dt);
    g.position.y = (1 - e) * -1.5;
    g.scale.setScalar(0.85 + 0.15 * e);
  });

  return (
    <group ref={group} position={[0, -1.1, 0]}>
      {/* Raised floor with oak finish and gold LED skirting */}
      <RoundedBox args={[6.2, 0.14, 4.6]} radius={0.03} position={[0, 0.07, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={OAK} roughness={0.55} />
      </RoundedBox>
      <mesh position={[0, 0.03, 2.305]}>
        <boxGeometry args={[6.2, 0.02, 0.01]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={1.4} />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 1.5, -2.2]} castShadow receiveShadow>
        <boxGeometry args={[6.2, 2.8, 0.16]} />
        <meshStandardMaterial color={WALL} roughness={0.85} />
      </mesh>
      {/* Side wall */}
      <mesh position={[-3.02, 1.5, -0.4]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 2.8, 3.6]} />
        <meshStandardMaterial color={WALL} roughness={0.85} />
      </mesh>
      {/* Ink feature fin with logo */}
      <mesh position={[1.9, 1.5, -2.08]} castShadow>
        <boxGeometry args={[1.9, 2.8, 0.1]} />
        <meshStandardMaterial color={INK} roughness={0.5} />
      </mesh>
      <mesh position={[1.9, 2.3, -2.02]}>
        <planeGeometry args={[1.5, 0.75]} />
        <meshBasicMaterial color={WALL} transparent opacity={0.0} />
      </mesh>

      {/* Branding: logo on a light badge */}
      <RoundedBox args={[1.55, 0.72, 0.04]} radius={0.04} position={[1.9, 2.25, -2.0]}>
        <meshStandardMaterial color={WALL} roughness={0.6} />
      </RoundedBox>
      <mesh position={[1.9, 2.25, -1.975]}>
        <planeGeometry args={[1.4, 0.6]} />
        <meshBasicMaterial map={logo} transparent toneMapped={false} />
      </mesh>

      {/* Project graphics */}
      <Panel map={a} w={2.6} h={1.6} position={[-1.1, 1.65, -2.115]} />
      <Panel map={b} w={2.4} h={1.6} position={[-2.935, 1.65, -0.4]} rotation={[0, Math.PI / 2, 0]} />
      <Panel map={c} w={1.5} h={1.0} position={[1.9, 1.15, -2.025]} />

      {/* Floating header ring with gold underlight */}
      <group position={[0.2, 3.35, 0.1]}>
        <mesh castShadow>
          <cylinderGeometry args={[1.7, 1.7, 0.5, 64, 1, true]} />
          <meshStandardMaterial color={INK} side={THREE.DoubleSide} roughness={0.4} />
        </mesh>
        <mesh position={[0, -0.26, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.7, 0.02, 8, 96]} />
          <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={2} />
        </mesh>
      </group>

      {/* Reception counter */}
      <group position={[1.3, 0.14, 1.3]}>
        <RoundedBox args={[1.8, 1.0, 0.65]} radius={0.06} position={[0, 0.5, 0]} castShadow receiveShadow>
          <meshStandardMaterial color={WALL} roughness={0.4} />
        </RoundedBox>
        <mesh position={[0, 1.02, 0]} castShadow>
          <boxGeometry args={[1.9, 0.05, 0.75]} />
          <meshStandardMaterial color={INK} roughness={0.3} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0.5, 0.33]}>
          <boxGeometry args={[1.8, 0.04, 0.01]} />
          <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={1.2} />
        </mesh>
      </group>

      {/* Display plinths */}
      {[
        [-1.6, 0.9, 0.6],
        [-0.7, 0.6, 1.4],
      ].map(([x, hgt, z], i) => (
        <group key={i} position={[x, 0.14, z]}>
          <mesh position={[0, hgt / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.5, hgt, 0.5]} />
            <meshStandardMaterial color={i ? INK : WALL} roughness={0.5} />
          </mesh>
          <mesh position={[0, hgt + 0.18, 0]} castShadow>
            <icosahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* Bar stools */}
      {[0.6, 2.0].map((x) => (
        <group key={x} position={[x, 0.14, 2.0]}>
          <mesh position={[0, 0.36, 0]} castShadow>
            <cylinderGeometry args={[0.025, 0.025, 0.72, 12]} />
            <meshStandardMaterial color="#888" metalness={0.9} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.74, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.2, 0.06, 24]} />
            <meshStandardMaterial color={INK} roughness={0.6} />
          </mesh>
        </group>
      ))}

      {/* Planter */}
      <group position={[-2.5, 0.14, 1.7]}>
        <mesh position={[0, 0.25, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.2, 0.5, 24]} />
          <meshStandardMaterial color={WALL} roughness={0.7} />
        </mesh>
        {[
          [0, 0.75, 0, 0.32],
          [0.14, 0.95, 0.05, 0.22],
          [-0.12, 1.0, -0.06, 0.2],
        ].map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]} castShadow>
            <icosahedronGeometry args={[r, 1]} />
            <meshStandardMaterial color="#5f7a52" roughness={0.9} flatShading />
          </mesh>
        ))}
      </group>

      {/* Ceiling spotlights shining on the walls */}
      {[-2, -0.5, 1.9].map((x) => (
        <mesh key={x} position={[x, 2.95, -1.95]} rotation={[0.6, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.07, 0.16, 12]} />
          <meshStandardMaterial color="#222" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

export default function Stand3D({ reduce = false }: { reduce?: boolean }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [6.5, 4.2, 8], fov: 34 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ camera }) => camera.lookAt(0, 0.6, 0)}
    >
      <ambientLight intensity={0.55} />
      <directionalLight
        position={[5, 9, 6]}
        intensity={1.6}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0005}
      />
      <spotLight position={[0, 6, 3]} angle={0.6} penumbra={0.8} intensity={30} color="#fff3dd" />
      <Suspense fallback={null}>
        <Stand reduce={reduce} />
        <Environment resolution={256}>
          <Lightformer intensity={2} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[12, 12, 1]} />
          <Lightformer intensity={1.2} color="#ffe9c7" position={[-6, 2, 2]} rotation-y={Math.PI / 2} scale={[12, 3, 1]} />
          <Lightformer intensity={0.8} position={[6, 2, 4]} rotation-y={-Math.PI / 2} scale={[12, 3, 1]} />
        </Environment>
      </Suspense>
      <ContactShadows position={[0, -1.12, 0]} opacity={0.35} scale={14} blur={2.6} far={4} />
    </Canvas>
  );
}
