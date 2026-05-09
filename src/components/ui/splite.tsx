"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";

function SplineLoading() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-zinc-950/40">
      <div
        className="loader h-9 w-9 rounded-full border-2 border-white/15 border-t-white/80"
        aria-label="Loading 3D scene"
      />
    </div>
  );
}

const Spline = dynamic(
  () => import("@splinetool/react-spline").then((mod) => mod.default),
  {
    ssr: false,
    loading: SplineLoading,
  },
);

export type SplineSceneProps = {
  scene: string;
  className?: string;
} & Omit<ComponentProps<typeof Spline>, "scene">;

export function SplineScene({ scene, className, ...rest }: SplineSceneProps) {
  return <Spline scene={scene} className={className} {...rest} />;
}
