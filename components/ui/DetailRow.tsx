import type { ReactNode } from "react";

type DetailRowProps = { title: ReactNode; children: ReactNode; className?: string };

/** Heading on the left third, supporting copy on the rest. Stacks on phones. */
export function DetailRow({ title, children, className = "max-md:gap-5" }: DetailRowProps) {
  return (
    <div className={`flex max-md:flex-col md:items-center md:gap-5 ${className}`}>
      <h3 className="max-md:w-1/2 md:flex-[0.5_0_0px]">{title}</h3>
      <div className="md:flex-[1_0_0px]">
        <div className="copy mx-auto max-w-[400px] max-md:ml-0">{children}</div>
      </div>
    </div>
  );
}
