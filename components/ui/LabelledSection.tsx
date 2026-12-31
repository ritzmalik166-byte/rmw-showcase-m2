import type { ReactNode } from "react";

type LabelledSectionProps = {
  id: string;
  label: string;
  children: ReactNode;
  /** Spacing of the section itself. */
  className?: string;
  /** Width and row spacing of the content column. */
  contentClassName?: string;
};

/** Small label on the left, rows of content on the right. Stacks on phones. */
export function LabelledSection({ id, label, children, className = "", contentClassName = "" }: LabelledSectionProps) {
  return (
    <section id={id} className={`gutter relative z-10 flex justify-end gap-2.5 bg-paper pt-10 max-md:flex-col ${className}`}>
      <h2 className="label max-md:w-[119px] md:flex-[0.33_0_0px]">{label}</h2>
      <div className={`flex flex-col ${contentClassName}`}>{children}</div>
    </section>
  );
}
