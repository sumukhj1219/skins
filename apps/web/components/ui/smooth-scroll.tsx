"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

/** Eased page scrolling. Nested scrollers keep native scroll; reduced motion disables easing. */
export function SmoothScroll() {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.085,
        wheelMultiplier: 0.9,
        anchors: { offset: -16 },
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
      }}
    />
  );
}
