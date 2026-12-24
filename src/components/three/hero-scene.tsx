"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reduced;
}

function OrbitRing({
  radius,
  tilt,
  opacity = 0.45,
}: {
  radius: number;
  tilt: [number, number, number];
  opacity?: number;
}) {
  return (
    <mesh rotation={tilt}>
      <torusGeometry args={[radius, 0.012, 8, 96]} />
      <meshBasicMaterial color="#22d3ee" transparent opacity={opacity} />
    </mesh>
  );
}

function Core() {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const reduced = useReducedMotion();

  useFrame((state, delta) => {
    if (!group.current) return;

    if (!reduced) {
      group.current.rotation.y += delta * 0.22;
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        state.pointer.y * 0.22,
        0.04
      );
      group.current.rotation.z = THREE.MathUtils.lerp(
        group.current.rotation.z,
        -state.pointer.x * 0.12,
        0.04
      );
      if (inner.current) {
        inner.current.rotation.y -= delta * 0.5;
        inner.current.rotation.x += delta * 0.18;
      }
    }
  });

  return (
    <group ref={group}>
      {/* Wireframe outer shell */}
      <mesh>
        <icosahedronGeometry args={[1.65, 1]} />
        <meshBasicMaterial color="#06b6d4" wireframe transparent opacity={0.55} />
      </mesh>

      {/* Solid inner facet */}
      <group ref={inner}>
        <mesh>
          <icosahedronGeometry args={[0.95, 0]} />
          <meshStandardMaterial
            color="#0e7490"
            emissive="#0891b2"
            emissiveIntensity={0.35}
            roughness={0.25}
            metalness={0.7}
            flatShading
          />
        </mesh>
      </group>

      {/* Orbiting rings */}
      <OrbitRing radius={2.1} tilt={[Math.PI / 2, 0, 0]} />
      <OrbitRing radius={2.5} tilt={[Math.PI / 2.6, 0.5, 0]} opacity={0.3} />
      <OrbitRing radius={2.9} tilt={[Math.PI / 3.4, -0.7, 0.3]} opacity={0.18} />

      {/* Satellite dots along the ring */}
      {[0, 1, 2].map((i) => {
        const angle = (i / 3) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(angle) * 2.1, 0, Math.sin(angle) * 2.1]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshBasicMaterial color="#67e8f9" />
          </mesh>
        );
      })}
    </group>
  );
}

function Particles({ count = 140 }: { count?: number }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.6 + Math.random() * 1.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#22d3ee"
        size={0.028}
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function HeroScene() {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5.6], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[3, 4, 5]} intensity={1.4} color="#67e8f9" />
        <pointLight position={[-4, -2, 3]} intensity={1.1} color="#06b6d4" />
        <Core />
        <Particles />
      </Canvas>
    </div>
  );
}
