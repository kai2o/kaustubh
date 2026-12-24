"use client";

import dynamic from "next/dynamic";

const WorldScene = dynamic(
  () =>
    import("@/components/three/world-scene").then((mod) => ({
      default: mod.WorldScene,
    })),
  { ssr: false, loading: () => null }
);

export function BackgroundScene() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <WorldScene />
    </div>
  );
}
