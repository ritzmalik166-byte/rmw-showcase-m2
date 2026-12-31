import type { ReactNode } from "react";
import { RollText } from "@/components/motion/RollText";

type CopyBlockProps = { children: ReactNode; readMoreHref?: string; className?: string };

/** Large body copy with a right-aligned "Read more" underneath. */
export function CopyBlock({ children, readMoreHref, className = "" }: CopyBlockProps) {
  return (
    <div className={`flex flex-col ${className}`}>
      {children}
      <RollText href={readMoreHref} className="mb-px self-end">
        Read more
      </RollText>
    </div>
  );
}
