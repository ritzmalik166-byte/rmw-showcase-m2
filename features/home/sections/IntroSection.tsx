import { CopyBlock } from "../components/CopyBlock";

export function IntroSection() {
  return (
    <section className="gutter relative z-10 grid gap-[50px] bg-paper py-10 md:grid-cols-2 md:max-lg:pb-25">
      <CopyBlock className="gap-2.5 md:col-start-2 lg:gap-5">
        <p className="copy-lg max-w-[600px]">
          4:DESIGN is a branding agency in New Delhi, working with clients across Delhi NCR, India and abroad. For 20+
          years we have built brands for hotels, restaurants, real estate developers and consumer companies. We take a
          brand from strategy and naming to logo and identity design, packaging design, spaces, film and digital.
        </p>
      </CopyBlock>
    </section>
  );
}
