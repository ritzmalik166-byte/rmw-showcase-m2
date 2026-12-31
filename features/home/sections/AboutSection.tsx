import { CopyBlock } from "../components/CopyBlock";

export function AboutSection() {
  return (
    <section id="about" className="grid gap-x-5 gap-y-10 px-5 pt-16 lg:grid-cols-2 lg:pt-20">
      {/* Bottom margin lines the heading up with the last line of copy, above "Read more". */}
      <h2 className="self-end uppercase lg:mb-[52px]">
        <span className="block text-[clamp(3rem,4.5vw,86px)] [font-kerning:none] leading-none tracking-[-0.03em]">Brands</span>
        <span className="mt-2 block text-[clamp(1.25rem,1.68vw,2rem)] leading-none tracking-[-0.03em]">
          Think, feel, look, talk
        </span>
      </h2>
      <CopyBlock className="gap-10">
        <p className="max-w-[595px]">
          We shape how brands think, feel, look, talk, and engage, ensuring every touchpoint delivers a seamless and
          memorable experience. Our strategic, creative, and digital expertise breathes life into brands, giving them a
          distinctive voice and identity.
        </p>
        <p className="max-w-[890px]">
          While some play it safe, we push boundaries. We believe in bold ideas, game-changing strategies, and fearless
          creativity. If you have the passion, curiosity, and drive, we’re here to make the impossible possible.
          4:DESIGN is a branding agency for visionaries—those who believe branding can transform businesses, redefine
          industries, shift perceptions, and influence behaviors. Let’s build something extraordinary together.
        </p>
      </CopyBlock>
    </section>
  );
}
