"use client";

import { useEffect, useRef } from "react";

/** `name` is the file name in public/videos, where a .webp poster sits beside each video. */
type LoopVideoProps = { name: string; type?: "mp4" | "webm"; label?: string; className?: string };

/**
 * Silent looping video. It loads and plays only while its parent is near the screen,
 * and stays on the poster for visitors who prefer reduced motion.
 */
export function LoopVideo({ name, type = "mp4", label, className }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video?.parentElement) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let near = false;

    const update = () => {
      if (near && !reducedMotion.matches) {
        // Browsers may refuse autoplay, for example in low power mode. The poster stays up then.
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    // Watch the parent, because a fixed video always counts as on screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        update();
      },
      { rootMargin: "200px" },
    );
    observer.observe(video.parentElement);
    reducedMotion.addEventListener("change", update);

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  return (
    <video
      ref={ref}
      src={`/videos/${name}.${type}`}
      poster={`/videos/${name}.webp`}
      muted
      loop
      playsInline
      preload="none"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className}
    />
  );
}
