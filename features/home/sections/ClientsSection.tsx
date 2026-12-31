import { LabelledSection } from "@/components/ui/LabelledSection";
import { DetailList } from "../components/DetailList";
import { industries } from "../data/services";

export function ClientsSection() {
  return (
    <LabelledSection
      id="clients"
      label="Who we work with"
      className="pb-15 max-md:gap-4 md:pb-25 lg:pb-[150px]"
      contentClassName="gap-10 md:flex-[0.86_0_0px] lg:flex-[0.66_0_0px]"
    >
      <DetailList items={industries} titleClassName="text-[32px]" />
    </LabelledSection>
  );
}
