"use client";

import { type PointerEvent, useEffect, useRef } from "react";

const REACH = 70; // px either side of the cursor
const STIFFNESS = 350;
const DAMPING = 40;

/** Letters swell and thicken near the cursor, each on its own spring. */
export function MagText({ text, className = "" }: { text: string; className?: string }) {
  const root = useRef<HTMLSpanElement>(null);
  const cursor = useRef(Infinity);
  const springs = useRef<{ value: number; speed: number }[]>([]);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const run = () => {
    if (frame.current || !root.current) return;
    const letters = [...root.current.children] as HTMLElement[];
    let last = performance.now();

    const step = (now: number) => {
      const seconds = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      let moving = false;

      // Read every position before writing, so the browser lays out once per frame.
      const targets = letters.map((letter) => {
        const { left, width } = letter.getBoundingClientRect();
        const distance = Math.abs(left + width / 2 - cursor.current);
        return distance < REACH ? 1 + 0.2 * (1 - distance / REACH) : 1;
      });

      letters.forEach((letter, i) => {
        const spring = (springs.current[i] ??= { value: 1, speed: 0 });
        spring.speed += (STIFFNESS * (targets[i] - spring.value) - DAMPING * spring.speed) * seconds;
        spring.value += spring.speed * seconds;

        if (Math.abs(targets[i] - spring.value) < 0.0005 && Math.abs(spring.speed) < 0.005) {
          spring.value = targets[i];
          spring.speed = 0;
        } else {
          moving = true;
        }

        const amount = Math.min(Math.max((spring.value - 1) / 0.2, 0), 1);
        letter.style.transform = amount ? `scale(${spring.value}, ${1 - 0.05 * amount})` : "";
        letter.style.webkitTextStroke = amount ? `${0.07 * amount}em currentColor` : "";
        letter.style.paddingInline = amount ? `${0.05 * amount}em` : "";
      });

      frame.current = moving ? requestAnimationFrame(step) : 0;
    };
    frame.current = requestAnimationFrame(step);
  };

  const follow = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cursor.current = event.clientX;
    run();
  };

  const release = () => {
    cursor.current = Infinity;
    run();
  };

  return (
    <>
      <span className="sr-only">{text}</span>
      <span
        ref={root}
        aria-hidden="true"
        onPointerMove={follow}
        onPointerLeave={release}
        className={`block whitespace-pre ${className}`}
      >
        {[...text].map((letter, i) => (
          <span key={i} className="inline-block">
            {letter}
          </span>
        ))}
      </span>
    </>
  );
}
