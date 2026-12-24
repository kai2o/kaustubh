"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const SECTION_IDS = ["hero", "about", "skills", "projects", "contact"] as const;

type Waypoint = {
  xRatio: number;
  y: number;
  z: number;
  scale: number;
  roll: number;
  pitch: number;
  yaw: number;
};

const WAYPOINTS: Waypoint[] = [
  { xRatio: 0.255, y: 0.05, z: 0.0, scale: 1.0, roll: 0.0, pitch: 0.1, yaw: 0.0 },
  { xRatio: 0.17, y: 0.02, z: -0.45, scale: 0.9, roll: 0.26, pitch: -0.08, yaw: 0.38 },
  { xRatio: -0.24, y: 0.05, z: -0.65, scale: 0.86, roll: -0.34, pitch: 0.12, yaw: -0.42 },
  { xRatio: 0.24, y: 0.0, z: -0.5, scale: 0.9, roll: 0.3, pitch: -0.1, yaw: 0.36 },
  { xRatio: -0.22, y: 0.0, z: -0.35, scale: 0.92, roll: -0.2, pitch: 0.08, yaw: -0.28 },
];

const MOONS = [
  { angle: 0.2, radius: 2.05, y: 0.1, size: 0.062, color: "#67e8f9" },
  { angle: 2.4, radius: 2.5, y: -0.22, size: 0.048, color: "#22d3ee" },
  { angle: 4.5, radius: 2.95, y: 0.28, size: 0.04, color: "#a5f3fc" },
];

type NumberRef = { current: number };
type PointerRef = { current: { x: number; y: number } };

const lerp = THREE.MathUtils.lerp;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function useTravelProgress(
  travelRef: NumberRef,
  reducedRef: { current: boolean }
) {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReduced = () => {
      reducedRef.current = mq.matches;
    };
    syncReduced();

    let raf = 0;

    const update = () => {
      raf = 0;
      const sections = SECTION_IDS.map((id) =>
        document.getElementById(id)
      ).filter((el): el is HTMLElement => Boolean(el));
      if (sections.length === 0) return;

      const nav = document.querySelector("nav");
      const navHeight = nav ? nav.getBoundingClientRect().height : 64;
      const y = window.scrollY;
      const targets = sections.map((el) =>
        Math.max(0, el.getBoundingClientRect().top + y - navHeight)
      );

      let t = 0;
      if (y >= targets[targets.length - 1]) {
        t = targets.length - 1;
      } else {
        for (let i = 0; i < targets.length - 1; i++) {
          if (y >= targets[i] && y <= targets[i + 1]) {
            const span = targets[i + 1] - targets[i];
            t = span > 0 ? i + (y - targets[i]) / span : i + 1;
            break;
          }
        }
      }

      travelRef.current = Math.min(
        sections.length - 1,
        Math.max(0, t)
      );
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mq.addEventListener("change", syncReduced);

    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", syncReduced);
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [travelRef, reducedRef]);
}

function usePointer(pointerRef: PointerRef) {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointerRef]);
}

function Starfield() {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 320;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = -6 + Math.random() * 7;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += Math.min(delta, 0.05) * 0.012;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#22d3ee"
        size={0.024}
        transparent
        opacity={0.38}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function DistantPlanet({
  position,
  radius,
  speed,
  opacity,
}: {
  position: [number, number, number];
  radius: number;
  speed: number;
  opacity: number;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const dt = Math.min(delta, 0.05);
    ref.current.rotation.y += dt * speed;
    ref.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * 0.25 + position[0]) * 0.16;
  });

  return (
    <group ref={ref} position={position}>
      <mesh>
        <icosahedronGeometry args={[radius, 1]} />
        <meshBasicMaterial
          color="#0891b2"
          wireframe
          transparent
          opacity={opacity}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, 0.3, 0]}>
        <torusGeometry args={[radius * 1.75, radius * 0.026, 6, 64]} />
        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={opacity * 0.85}
        />
      </mesh>
    </group>
  );
}

function DistantPlanets() {
  return (
    <group>
      <DistantPlanet
        position={[-4.6, 1.9, -4.5]}
        radius={0.34}
        speed={0.18}
        opacity={0.24}
      />
      <DistantPlanet
        position={[4.8, -2.1, -5]}
        radius={0.26}
        speed={-0.22}
        opacity={0.2}
      />
      <DistantPlanet
        position={[0.9, 3.0, -6]}
        radius={0.18}
        speed={0.3}
        opacity={0.18}
      />
    </group>
  );
}

function Traveler({
  travelRef,
  pointerRef,
  reducedRef,
}: {
  travelRef: NumberRef;
  pointerRef: PointerRef;
  reducedRef: { current: boolean };
}) {
  const { viewport, size } = useThree();

  const traveler = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);
  const moons = useRef<THREE.Group>(null);
  const motes = useRef<THREE.Group>(null);
  const streaks = useRef<THREE.Group>(null);

  const haloMat = useRef<THREE.MeshBasicMaterial>(null);
  const shellMat = useRef<THREE.MeshBasicMaterial>(null);
  const coreMat = useRef<THREE.MeshStandardMaterial>(null);
  const moteMat = useRef<THREE.PointsMaterial>(null);
  const streakMat = useRef<THREE.LineBasicMaterial>(null);

  const current = useRef(0);
  const warp = useRef(0);
  const lastTarget = useRef(0);

  const motePositions = useMemo(() => {
    const count = 180;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.1 + Math.random() * 1.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi) * 0.7;
    }
    return arr;
  }, []);

  const streakPositions = useMemo(() => {
    const count = 56;
    const arr = new Float32Array(count * 2 * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const z = (Math.random() - 0.5) * 2.4;
      const r1 = 2.0 + Math.random() * 0.9;
      const len = 0.5 + Math.random() * 1.5;
      arr.set(
        [
          Math.cos(theta) * r1,
          Math.sin(theta) * r1,
          z,
          Math.cos(theta) * (r1 + len),
          Math.sin(theta) * (r1 + len),
          z,
        ],
        i * 6
      );
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const reduced = reducedRef.current;
    const target = Math.max(
      0,
      Math.min(WAYPOINTS.length - 1, travelRef.current)
    );
    const node = traveler.current;
    if (!node) return;

    if (reduced) {
      current.current = target;
    } else {
      const follow = 1 - Math.exp(-4.5 * dt);
      current.current += (target - current.current) * follow;
    }

    const speed = Math.abs(target - lastTarget.current) / Math.max(dt, 0.001);
    lastTarget.current = target;
    const targetWarp = reduced
      ? 0
      : clamp01(speed * 0.45 + Math.abs(target - current.current) * 1.4);
    const warpLambda = targetWarp > warp.current ? 10 : 4;
    warp.current += (targetWarp - warp.current) * (1 - Math.exp(-warpLambda * dt));
    const w = warp.current;

    const p = Math.max(0, Math.min(WAYPOINTS.length - 1, current.current));
    const seg = Math.min(WAYPOINTS.length - 2, Math.floor(p));
    const rawF = p - seg;
    const f = rawF * rawF * (3 - 2 * rawF);

    const a = WAYPOINTS[seg];
    const b = WAYPOINTS[seg + 1];

    const xRatio = lerp(a.xRatio, b.xRatio, f);
    const baseY = lerp(a.y, b.y, f);
    const baseZ = lerp(a.z, b.z, f);
    const scale = lerp(a.scale, b.scale, f);
    const roll = lerp(a.roll, b.roll, f);
    const pitch = lerp(a.pitch, b.pitch, f);
    const yaw = lerp(a.yaw, b.yaw, f);

    const isMobile = size.width < 640;
    const isTablet = size.width >= 640 && size.width < 1024;
    const x = viewport.width * (isMobile ? 0.16 : isTablet ? 0.31 : xRatio);
    const hop = reduced
      ? 0
      : Math.sin(Math.PI * rawF) * (isMobile ? 0.08 : isTablet ? 0.16 : 0.32);
    const finalScale = scale * (isMobile ? 0.5 : isTablet ? 0.6 : 1);

    node.position.set(x, baseY + hop, baseZ + w * 0.35);
    node.scale.setScalar(finalScale * (1 + w * 0.06));
    node.rotation.x = pitch + (reduced ? 0 : pointerRef.current.y * 0.14);
    node.rotation.y = yaw + (reduced ? 0 : pointerRef.current.x * 0.18);
    node.rotation.z = roll;

    if (!reduced) {
      if (shell.current) {
        shell.current.rotation.y += dt * (0.2 + w * 2.8);
        shell.current.rotation.x += dt * (0.07 + w * 1.2);
      }
      if (inner.current) {
        inner.current.rotation.y -= dt * (0.55 + w * 4.5);
        inner.current.rotation.x += dt * (0.2 + w * 2.0);
      }
      if (rings.current) {
        rings.current.rotation.z += dt * (0.1 + w * 5.0);
      }
      if (moons.current) {
        moons.current.rotation.y += dt * (0.35 + w * 3.8);
        moons.current.rotation.x += dt * (0.12 + w * 2.0);
      }
      if (motes.current) {
        motes.current.rotation.y -= dt * (0.14 + w * 2.4);
        motes.current.rotation.z += dt * (0.05 + w * 1.2);
      }
      if (streaks.current) {
        streaks.current.rotation.z += dt * (0.5 + w * 8.0);
        streaks.current.scale.setScalar(1 + w * 0.35);
      }
    }

    if (haloMat.current) haloMat.current.opacity = 0.05 + w * 0.12;
    if (streakMat.current) streakMat.current.opacity = Math.min(0.75, w * 0.65);
    if (coreMat.current) coreMat.current.emissiveIntensity = 0.35 + w * 1.1;
    if (shellMat.current) shellMat.current.opacity = 0.48 + w * 0.35;
    if (moteMat.current) moteMat.current.opacity = 0.5 + w * 0.35;
  });

  return (
    <group ref={traveler}>
      <mesh>
        <sphereGeometry args={[2.4, 32, 32]} />
        <meshBasicMaterial
          ref={haloMat}
          color="#22d3ee"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <group ref={rings}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.05, 0.014, 8, 128]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.55} />
        </mesh>
        <mesh rotation={[Math.PI / 2.6, 0.5, 0]}>
          <torusGeometry args={[2.5, 0.011, 8, 128]} />
          <meshBasicMaterial color="#06b6d4" transparent opacity={0.38} />
        </mesh>
        <mesh rotation={[Math.PI / 3.4, -0.7, 0.3]}>
          <torusGeometry args={[2.95, 0.009, 8, 128]} />
          <meshBasicMaterial color="#67e8f9" transparent opacity={0.24} />
        </mesh>
      </group>

      <group ref={moons}>
        {MOONS.map((moon, i) => (
          <mesh
            key={i}
            position={[
              Math.cos(moon.angle) * moon.radius,
              moon.y,
              Math.sin(moon.angle) * moon.radius,
            ]}
          >
            <sphereGeometry args={[moon.size, 16, 16]} />
            <meshBasicMaterial color={moon.color} transparent opacity={0.9} />
          </mesh>
        ))}
      </group>

      <group ref={shell}>
        <mesh>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshBasicMaterial
            ref={shellMat}
            color="#06b6d4"
            wireframe
            transparent
            opacity={0.5}
          />
        </mesh>
        <group ref={inner}>
          <mesh>
            <icosahedronGeometry args={[0.95, 0]} />
            <meshStandardMaterial
              ref={coreMat}
              color="#0e7490"
              emissive="#0891b2"
              emissiveIntensity={0.35}
              roughness={0.22}
              metalness={0.72}
              flatShading
            />
          </mesh>
        </group>
      </group>

      <group ref={motes}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[motePositions, 3]} />
          </bufferGeometry>
          <pointsMaterial
            ref={moteMat}
            color="#22d3ee"
            size={0.032}
            transparent
            opacity={0.5}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>

      <group ref={streaks}>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[streakPositions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial
            ref={streakMat}
            color="#67e8f9"
            transparent
            opacity={0}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </lineSegments>
      </group>
    </group>
  );
}

export function WorldScene() {
  const travelRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const reducedRef = useRef(false);

  useTravelProgress(travelRef, reducedRef);
  usePointer(pointerRef);

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} color="#67e8f9" />
      <pointLight position={[-4, -2, 3]} intensity={1.2} color="#06b6d4" />
      <Starfield />
      <DistantPlanets />
      <Traveler
        travelRef={travelRef}
        pointerRef={pointerRef}
        reducedRef={reducedRef}
      />
    </Canvas>
  );
}
