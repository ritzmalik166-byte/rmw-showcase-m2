import { DetailRow } from "@/components/ui/DetailRow";
import { LabelledSection } from "@/components/ui/LabelledSection";
import { numbers } from "../data/numbers";

export function NumbersSection() {
  return (
    <LabelledSection id="numbers" label="Numbers and recognition" className="pt-28 pb-20 lg:pt-[171px] lg:pb-[116px]">
      {numbers.map(({ value, label, detail }) => (
        <DetailRow
          key={label}
          className="min-h-[140px] last:border-b-0 max-xl:py-8"
          title={
            <span className="block text-[clamp(2.75rem,4.41vw,84px)] leading-none tracking-[-0.01em]">{value}</span>
          }
        >
          <p>{label}</p>
          {detail && <p className="mt-2.5">{detail}</p>}
        </DetailRow>
      ))}
    </LabelledSection>
  );
}
