"use client";

import { useLenis } from "lenis/react";

/** Scrolls down by one screen. */
export function ScrollCue() {
  const lenis = useLenis();
  return (
    <button type="button" onClick={() => lenis?.scrollTo(window.innerHeight)} className="label cursor-pointer">
      Scroll to view more ↓
    </button>
  );
}
