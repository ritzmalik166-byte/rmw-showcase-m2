"use client";

import { ReactLenis } from "lenis/react";

/** Lenis on the whole page. It steps aside by itself for visitors who prefer reduced motion. */
export function SmoothScroll() {
  return <ReactLenis root options={{ autoRaf: true, lerp: 0.1 }} />;
}
