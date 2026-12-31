import type { ReactNode } from "react";

type DetailRowProps = { title: ReactNode; children: ReactNode; className?: string };

/** Heading on the left, supporting copy on the right, both centred in the row. */
export function DetailRow({ title, children, className = "" }: DetailRowProps) {
  return (
    <div className={`grid items-center gap-x-5 gap-y-4 border-b border-ink md:grid-cols-2 ${className}`}>
      <h3>{title}</h3>
      <div className="copy max-w-[402px]">{children}</div>
    </div>
  );
}
