import { LabelledSection } from "@/components/ui/LabelledSection";
import { DetailList } from "../components/DetailList";
import { services } from "../data/services";

export function ServicesSection() {
  return (
    <LabelledSection
      id="services"
      label="What we do"
      className="pb-15 max-md:gap-[50px] md:pb-25 lg:pb-[130px]"
      contentClassName="gap-10 md:flex-[0.86_0_0px] lg:flex-[0.66_0_0px]"
    >
      <DetailList items={services} titleClassName="text-[36px]" />
    </LabelledSection>
  );
}
