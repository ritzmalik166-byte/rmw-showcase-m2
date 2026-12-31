import Image from "next/image";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { brand } from "@/config/site";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[70svh] flex-col px-5 pt-44 pb-5 lg:pt-[clamp(11rem,24.05svh,14.5rem)]">
      <Image
        src="/images/award-badge.webp"
        alt="International Property Awards accredited agency"
        width={292}
        height={77}
        loading="eager"
        unoptimized
        className="absolute top-20 right-0 h-auto w-52 lg:top-[13svh] lg:w-[292px]"
      />

      <h1 className="title-hero">
        <span className="mb-[0.2em] flex items-end">
          Branding
          <LoopVideo name="headline" className="mr-[0.25em] ml-[0.17em] aspect-[120/67] h-[0.94em] object-cover" />
          agency
        </span>
        <span className="block">from New Delhi,</span>
        <span className="block">working globally.</span>
      </h1>

      <div className="label mt-auto flex flex-wrap items-end justify-between gap-x-5 gap-y-3 pt-20 md:grid md:grid-cols-4">
        <p className="max-md:w-full md:col-span-2">Ideas can come from anywhere.</p>
        <a href="#showreel" className="whitespace-nowrap underline-offset-4 hover:underline md:text-center lg:pr-4">
          Scroll to view more ↓
        </a>
        <p className="text-right">©{brand.year}</p>
      </div>
    </section>
  );
}
