import type { ReactNode } from "react";

type LabelledSectionProps = { id: string; label: string; children: ReactNode; className?: string };

/** Small label in the left third, content across the other two. Stacks below `lg`. */
export function LabelledSection({ id, label, children, className = "" }: LabelledSectionProps) {
  return (
    <section
      id={id}
      className={`grid gap-x-5 gap-y-6 px-5 md:pl-[38px] lg:grid-cols-[603fr_1224fr] ${className}`}
    >
      <h2 className="label">{label}</h2>
      <div>{children}</div>
    </section>
  );
}
