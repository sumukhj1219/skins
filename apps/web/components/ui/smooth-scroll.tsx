"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

/**
 * Eased wheel and trackpad scrolling for the whole page (Lenis). Anchor links
 * glide to their target; nested scrollers (code panes, tab rows) keep their
 * own scroll; reduced-motion users get plain native scrolling.
 */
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
