import { AboutSection } from "../sections/AboutSection";
import { HeroSection } from "../sections/HeroSection";
import { IntroSection } from "../sections/IntroSection";
import { NumbersSection } from "../sections/NumbersSection";
import { ServicesSection } from "../sections/ServicesSection";
import { ShowreelSection } from "../sections/ShowreelSection";
import { WorkSection } from "../sections/WorkSection";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <ShowreelSection />
      <IntroSection />
      <WorkSection />
      <ServicesSection />
      <AboutSection />
      <NumbersSection />
    </>
  );
}
