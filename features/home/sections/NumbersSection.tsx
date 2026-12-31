import { Fragment } from "react";
import { Counter } from "@/components/motion/Counter";
import { RevealLine } from "@/components/motion/RevealLine";
import { DetailRow } from "@/components/ui/DetailRow";
import { LabelledSection } from "@/components/ui/LabelledSection";
import { numbers } from "../data/numbers";

export function NumbersSection() {
  return (
    <LabelledSection
      id="numbers"
      label="Numbers and recognition"
      className="pb-25 max-md:gap-5 md:pb-[130px]"
      contentClassName="gap-5 pt-[21px] md:pt-4 md:flex-[0.66_0_0px] md:gap-[15px]"
    >
      {numbers.map(({ from, to, label, detail }, i) => (
        <Fragment key={label}>
          {i > 0 && <RevealLine />}
          <DetailRow
            className="max-md:gap-2.5"
            title={
              <span className="block text-[50px] leading-[normal] font-normal md:text-[83px]">
                <Counter from={from} to={to} suffix="+" />
              </span>
            }
          >
            <p>{label}</p>
            {detail && <p className="mt-2.5">{detail}</p>}
          </DetailRow>
        </Fragment>
      ))}
    </LabelledSection>
  );
}
