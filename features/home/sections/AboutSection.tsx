import { CopyBlock } from "../components/CopyBlock";

export function AboutSection() {
  return (
    <section id="about" className="gutter relative z-10 grid gap-[50px] bg-paper pt-[51px] pb-15 md:grid-cols-2 md:items-end md:pb-25 lg:pb-[130px]">
      {/* Bottom padding lines the heading up with the last line of copy, above "Read more". */}
      <h2 className="uppercase md:pb-[54px]">
        <span className="block text-[56px] leading-none tracking-[-0.03em] md:text-[74px] lg:text-[90px]">Brands</span>
        <span className="mt-2.5 block text-[20px] leading-none tracking-[-0.03em] md:text-[26px] lg:text-[32px]">
          Think, feel, look, talk
        </span>
      </h2>
      <CopyBlock className="gap-10">
        <p className="copy-lg -mb-[30px] max-w-[600px] lg:-mb-5">
          We shape how brands think, feel, look, talk, and engage, ensuring every touchpoint delivers a seamless and
          memorable experience. Our strategic, creative, and digital expertise breathes life into brands, giving them a
          distinctive voice and identity.
        </p>
        <p className="copy-lg">
          While some play it safe, we push boundaries. We believe in bold ideas, game-changing strategies, and fearless
          creativity. If you have the passion, curiosity, and drive, we’re here to make the impossible possible.
          4:DESIGN is a branding agency for visionaries—those who believe branding can transform businesses, redefine
          industries, shift perceptions, and influence behaviors. Let’s build something extraordinary together.
        </p>
      </CopyBlock>
    </section>
  );
}
