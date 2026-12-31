"use client";

import { useEffect, useRef, useState } from "react";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const STEP_MS = 70;

/** On hover, letters turn random one after another, then settle back in the same order. */
export function ScrambleText({ children: text }: { children: string }) {
  const [shown, setShown] = useState(text);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);

  useEffect(() => () => clearInterval(timer.current), []);

  const scramble = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clearInterval(timer.current);
    let step = 0;
    timer.current = setInterval(() => {
      if (step >= text.length * 2) {
        clearInterval(timer.current);
        setShown(text);
        return;
      }
      const isRandom = (i: number) => i <= step && i >= step - text.length;
      setShown(
        [...text]
          .map((letter, i) => (isRandom(i) ? LETTERS[Math.floor(Math.random() * LETTERS.length)] : letter))
          .join(""),
      );
      step++;
    }, STEP_MS);
  };

  return (
    <span onMouseEnter={scramble}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
