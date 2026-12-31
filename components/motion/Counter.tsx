"use client";

import { useEffect, useRef, useState } from "react";

type CounterProps = { from: number; to: number; suffix?: string };

/** Counts up by one every tenth of a second while it is on screen. */
export function Counter({ from, to, suffix = "" }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(from);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const counting = visible && value < to;

  useEffect(() => {
    if (!counting) return;
    const timer = setInterval(() => setValue((current) => Math.min(current + 1, to)), 100);
    return () => clearInterval(timer);
  }, [counting, to]);

  return (
    <span ref={ref}>
      <span className="sr-only">{`${to}${suffix}`}</span>
      <span aria-hidden="true">{`${value}${suffix}`}</span>
    </span>
  );
}
