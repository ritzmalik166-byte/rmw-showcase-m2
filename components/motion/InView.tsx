"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

type InViewProps = { amount: number; className?: string; children: ReactNode };

/**
 * Gets `data-visible` once `amount` (0 to 1) of it has been on screen, and keeps it.
 * Children animate with `group-data-visible/view:` classes.
 */
export function InView({ amount, className = "", children }: InViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: amount },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [amount]);

  return (
    <div ref={ref} data-visible={visible || undefined} className={`group/view ${className}`}>
      {children}
    </div>
  );
}
