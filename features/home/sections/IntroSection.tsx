import { CopyBlock } from "../components/CopyBlock";

export function IntroSection() {
  return (
    <section className="grid gap-x-5 px-5 pt-20 pb-[92px] lg:grid-cols-2 lg:pt-28">
      <CopyBlock readMoreHref="/#about" className="gap-5 lg:col-start-2">
        <p className="max-w-[595px]">
          4:DESIGN is a branding agency in New Delhi, working with clients across Delhi NCR, India and abroad. For 20+
          years we have built brands for hotels, restaurants, real estate developers and consumer companies. We take a
          brand from strategy and naming to logo and identity design, packaging design, spaces, film and digital.
        </p>
      </CopyBlock>
    </section>
  );
}
