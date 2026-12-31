import type { ReactNode } from "react";
import { TextLink } from "@/components/ui/TextLink";

type CopyBlockProps = { children: ReactNode; readMoreHref?: string; className?: string };

/** Large body copy with a right-aligned "Read more" underneath. */
export function CopyBlock({ children, readMoreHref, className = "" }: CopyBlockProps) {
  return (
    <div className={`flex flex-col ${className}`}>
      <div className="copy-lg flex flex-col gap-5 lg:pl-[15px]">{children}</div>
      <TextLink href={readMoreHref} className="label self-end">
        Read more
      </TextLink>
    </div>
  );
}
