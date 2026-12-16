"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import type { Group, Mesh } from "three";

const GOLD = "#D4AF37";
const SAFFRON = "#E87516";
const BHAGWA = "#B94C13";

function Pillar({ x }: { x: number }) {
  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, -2.6, 0]}>
        <boxGeometry args={[0.9, 0.4, 0.9]} />
        <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.28, 0.36, 4.6, 32]} />
        <meshStandardMaterial color={BHAGWA} metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[0, 2.5, 0]}>
        <boxGeometry args={[0.95, 0.35, 0.95]} />
        <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.25} />
      </mesh>
    </group>
  );
}

function Arch({ x }: { x: number }) {
  return (
    <mesh position={[x, 2.6, 0]}>
      <torusGeometry args={[1.5, 0.12, 16, 64, Math.PI]} />
      <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.2} />
    </mesh>
  );
}

function Lotus() {
  const ref = useRef<Group>(null);
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.z += d * 0.08;
  });
  return (
    <group ref={ref} position={[0, -2.2, -3]}>
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <mesh
            key={i}
            rotation={[0, 0, a]}
            position={[-Math.sin(a) * 0.9, Math.cos(a) * 0.9, 0]}
            scale={[0.5, 1.2, 0.2]}
          >
            <sphereGeometry args={[1, 32, 16]} />
            <meshStandardMaterial
              color={i % 2 ? SAFFRON : GOLD}
              metalness={0.7}
              roughness={0.3}
              emissive={BHAGWA}
              emissiveIntensity={0.15}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function Petals({ count }: { count: number }) {
  const refs = useRef<Mesh[]>([]);
  const data = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 18,
        y: Math.random() * 12 - 4,
        z: (Math.random() - 0.5) * 6,
        s: Math.random() * 0.4 + 0.4,
        sp: Math.random() * 0.6 + 0.3,
      })),
    [count]
  );

  useFrame((state, d) => {
    refs.current.forEach((m, i) => {
      if (!m) return;
      const v = data[i];
      v.y -= v.sp * d;
      if (v.y < -4) v.y = 8;
      m.position.set(v.x + Math.sin(state.clock.elapsedTime + i) * 0.5, v.y, v.z);
      m.rotation.x += d;
      m.rotation.y += d * 0.6;
    });
  });

  return (
    <>
      {data.map((v, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) refs.current[i] = el;
          }}
          scale={[v.s, v.s * 0.5, v.s * 0.2]}
        >
          <sphereGeometry args={[0.2, 10, 8]} />
          <meshStandardMaterial color={SAFFRON} emissive={BHAGWA} emissiveIntensity={0.3} />
        </mesh>
      ))}
    </>
  );
}

function CameraRig({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  useFrame((state, delta) => {
    const cam = state.camera;
    const intro = Math.max(0, 1 - state.clock.elapsedTime / 3) * 8;
    const targetZ = 12 - progressRef.current * 4 + intro;
    const k = Math.min(1, delta * 2);
    cam.position.z += (targetZ - cam.position.z) * k;
    cam.position.x += (state.pointer.x * 1.2 - cam.position.x) * k;
    cam.position.y += (0.6 + state.pointer.y * 0.5 - cam.position.y) * k;
    cam.lookAt(0, 0, 0);
  });
  return null;
}

export default function Hero3D({
  progressRef,
  mobile,
}: {
  progressRef: React.MutableRefObject<number>;
  mobile: boolean;
}) {
  return (
    <Canvas dpr={[1, mobile ? 1 : 1.5]} camera={{ position: [0, 0.6, 20], fov: 45 }} gl={{ antialias: !mobile }}>
      <color attach="background" args={["#211713"]} />
      <fog attach="fog" args={["#211713", 10, 26]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 8, 5]} intensity={2} color="#FFF4E3" />
      <pointLight position={[-4, 2, 3]} intensity={40} color={GOLD} />

      <Lotus />
      {(mobile ? [-4, 4] : [-6, -3, 3, 6]).map((x) => (
        <Pillar key={x} x={x} />
      ))}
      {(mobile ? [] : [-4.5, 4.5]).map((x) => (
        <Arch key={x} x={x} />
      ))}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#581D17" roughness={0.8} />
      </mesh>

      <Petals count={mobile ? 12 : 40} />
      <Sparkles count={mobile ? 40 : 150} scale={[16, 10, 8]} size={3} speed={0.3} color={SAFFRON} opacity={0.8} />
      <CameraRig progressRef={progressRef} />
    </Canvas>
  );
}
