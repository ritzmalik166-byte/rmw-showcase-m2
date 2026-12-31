import { Footer } from "@/components/layout/Footer";
import { AboutSection } from "../sections/AboutSection";
import { ClientsSection } from "../sections/ClientsSection";
import { HeroSection } from "../sections/HeroSection";
import { IntroSection } from "../sections/IntroSection";
import { NumbersSection } from "../sections/NumbersSection";
import { ServicesSection } from "../sections/ServicesSection";
import { ShowreelSection } from "../sections/ShowreelSection";
import { WorkSection } from "../sections/WorkSection";

/** The showreel stays pinned for the whole page; the sections slide over it and the footer reveals it again. */
export function HomePage() {
  return (
    <div className="relative isolate">
      <main className="contents">
        <HeroSection />
        <ShowreelSection />
        <IntroSection />
        <WorkSection />
        <ServicesSection />
        <ClientsSection />
        <AboutSection />
        <NumbersSection />
      </main>
      <Footer />
    </div>
  );
}
