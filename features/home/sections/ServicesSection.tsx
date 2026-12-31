import { DetailRow } from "@/components/ui/DetailRow";
import { LabelledSection } from "@/components/ui/LabelledSection";
import { industries, services } from "../data/services";

export function ServicesSection() {
  return (
    <LabelledSection id="services" label="What we do" className="pt-24 lg:pt-40">
      <div className="lg:-mt-10">
        {services.map(({ title, detail }) => (
          <DetailRow key={title} className="py-8 lg:py-10" title={<RowTitle className="lg:text-4xl">{title}</RowTitle>}>
            {detail}
          </DetailRow>
        ))}
        {industries.map(({ title, detail }) => (
          <DetailRow
            key={title}
            className="py-8 last:border-b-0 lg:py-10"
            title={<RowTitle className="lg:text-[32px]">{title}</RowTitle>}
          >
            {detail}
          </DetailRow>
        ))}
      </div>
    </LabelledSection>
  );
}

function RowTitle({ children, className }: { children: string; className: string }) {
  return <span className={`block text-[28px] leading-[1.1] font-medium tracking-[-0.01em] ${className}`}>{children}</span>;
}
