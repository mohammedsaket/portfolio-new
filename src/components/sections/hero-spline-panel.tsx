"use client";

import { motion } from "framer-motion";
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";

const DEFAULT_SCENE =
  process.env.NEXT_PUBLIC_SPLINE_SCENE_URL ??
  "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";

/**
 * Full-bleed hero layer: Spline anchored to the right (desktop) or lower half (mobile),
 * with a left scrim so copy stays legible. Hero copy uses `.pointer-events-auto` above this layer.
 */
export function HeroSplinePanel() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <Spotlight
        className="-top-[28rem] left-1/2 w-[138%] -translate-x-1/4 opacity-50 lg:-top-[22rem] lg:left-auto lg:right-[-18%] lg:translate-x-0 lg:w-[90%]"
        fill="white"
      />

      {/* Scene uses fixed heights so loading never changes hero visual height. */}
      <div className="relative z-[2] h-full">
        <div className="absolute inset-x-[-8%] bottom-6 h-[460px] sm:h-[580px] lg:inset-x-auto lg:bottom-auto lg:right-[-5%] lg:top-1/2 lg:h-[840px] lg:w-[70%] lg:-translate-y-1/2">
          {/* Must sit above sibling scrims and receive events (parent is pointer-events-none; auto re-enables hits on canvas). */}
          <div className="pointer-events-auto h-full w-full">
            <SplineScene scene={DEFAULT_SCENE} className="h-full w-full" />
          </div>
        </div>
      </div>

      {/* Purely visual overlay — never capture mouse (would block Orbit-controls on Spline). */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[3] w-full bg-gradient-to-b from-[#030712] via-[#030712]/88 to-[#030712]/55 sm:via-[#030712]/80 lg:w-[56%] lg:bg-gradient-to-r lg:from-[#030712] lg:via-[#030712]/85 lg:to-transparent lg:to-60%" />
    </motion.div>
  );
}
