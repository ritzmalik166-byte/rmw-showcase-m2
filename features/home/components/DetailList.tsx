import { Fragment } from "react";
import { RevealLine } from "@/components/motion/RevealLine";
import { DetailRow } from "@/components/ui/DetailRow";

type DetailListProps = { items: { title: string; detail: string }[]; titleClassName: string };

/** Title and description rows, each closed by a line that draws in. */
export function DetailList({ items, titleClassName }: DetailListProps) {
  return items.map(({ title, detail }) => (
    <Fragment key={title}>
      <DetailRow title={<span className={`block leading-[1.4] font-medium tracking-[-0.01em] ${titleClassName}`}>{title}</span>}>
        {detail}
      </DetailRow>
      <RevealLine />
    </Fragment>
  ));
}
