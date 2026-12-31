import Image from "next/image";
import type { ReactNode } from "react";
import { RollText } from "@/components/motion/RollText";
import { ScrollCue } from "@/components/motion/ScrollCue";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { brand } from "@/config/site";

export function HeroSection() {
  return (
    <section className="gutter relative z-10 flex h-[60vh] flex-col justify-center overflow-hidden bg-paper max-[360px]:min-h-[380px] lg:h-[70vh] lg:gap-px">
      <Image
        src="/images/award-badge.webp"
        alt="International Property Awards accredited agency"
        width={292}
        height={77}
        loading="eager"
        unoptimized
        className="absolute top-[120px] right-0.5 z-10 h-auto w-[min(165px,45.8333vw)] md:top-[250px] md:w-[180px] lg:top-[120px] lg:w-[290px]"
      />

      <h1 className="title-hero">
        <span className="sr-only">Branding agency from New Delhi, working globally.</span>
        <span aria-hidden="true" className="flex flex-col max-md:hidden lg:gap-px">
          <span className="flex h-25 items-center overflow-hidden whitespace-pre">
            <Rise delay={0.1}>{"Branding "}</Rise>
            <Rise delay={0.1} className="w-[120px] pt-1.5">
              <LoopVideo name="headline" className="aspect-video w-full object-cover" />
            </Rise>
            <span className="overflow-hidden pl-1.5">
              <Rise delay={0.1}>{" agency"}</Rise>
            </span>
          </span>
          <Line delay={0.2}>from New Delhi,</Line>
          <Line delay={0.3}>working globally.</Line>
        </span>
        <span aria-hidden="true" className="block pt-[50px] md:hidden">
          <Line delay={0.1}>Branding agency</Line>
          <Line delay={0.3}>from New Delhi,</Line>
          <Line delay={0.5}>working globally.</Line>
        </span>
      </h1>

      <div className="absolute inset-x-0 bottom-0 flex items-center gap-5 px-5 pb-5">
        <div className="flex-[3_0_0px] animate-fade [animation-delay:0.5s]">
          <RollText>Ideas can come from anywhere.</RollText>
        </div>
        <div className="flex flex-[4_0_0px] animate-fade justify-center [animation-delay:0.9s] max-md:hidden">
          <ScrollCue />
        </div>
        <p className="label flex-[1_0_0px] animate-fade text-right [animation-delay:1s] max-md:hidden">©{brand.year}</p>
      </div>
    </section>
  );
}

/** Slides up into place from below its line, which clips it. */
function Rise({ delay, className = "", children }: { delay: number; className?: string; children: ReactNode }) {
  return (
    <span style={{ animationDelay: `${delay}s` }} className={`block flex-none animate-rise ${className}`}>
      {children}
    </span>
  );
}

function Line({ delay, children }: { delay: number; children: string }) {
  return (
    <span className="block overflow-hidden">
      <Rise delay={delay}>{children}</Rise>
    </span>
  );
}
