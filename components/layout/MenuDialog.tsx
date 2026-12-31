"use client";

import { useLenis } from "lenis/react";
import Image from "next/image";
import type { MouseEvent, Ref } from "react";
import { RollText } from "@/components/motion/RollText";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { brand, contact, navigation } from "@/config/site";
import { SocialLinks } from "./SocialLinks";

/**
 * Full-screen menu. The native dialog handles Escape and keeps focus inside, and
 * the entrance animations replay each time it opens.
 */
export function MenuDialog({ ref }: { ref: Ref<HTMLDialogElement> }) {
  const lenis = useLenis();

  const goTo = (event: MouseEvent<HTMLAnchorElement>, hash: string) => {
    event.currentTarget.closest("dialog")?.close();
    if (!lenis) return;
    event.preventDefault();
    lenis.start();
    lenis.scrollTo(hash);
    window.history.pushState(null, "", hash);
  };

  return (
    <dialog
      ref={ref}
      aria-label="Menu"
      onClose={() => lenis?.start()}
      data-lenis-prevent
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-ink text-white"
    >
      <div className="relative flex h-full">
        <div className="absolute inset-y-0 right-0 w-1/2 animate-fade [animation-delay:0.1s] max-md:hidden">
          <LoopVideo name="headline" className="size-full object-cover" />
        </div>

        <div className="gutter absolute inset-x-0 top-0 z-10 flex items-center gap-2.5 pt-5">
          <div className="flex-[3_0_0px]">
            <Image src="/images/logo.png" alt={brand.name} width={94} height={21} unoptimized className="h-[18.6px] w-[94px] object-cover brightness-0 invert" />
          </div>
          <p className="label flex-[4_0_0px] text-paper max-md:hidden">{brand.role}</p>
          <p className="label flex-[4_0_0px] text-paper max-md:hidden">{brand.location}</p>
          <form method="dialog" className="flex flex-[1_0_0px] justify-end">
            <button className="-m-3 cursor-pointer p-3">
              <RollText>Close</RollText>
            </button>
          </form>
        </div>

        <nav aria-label="Main" className="relative w-full overflow-y-auto pt-[59px] pb-[73px] md:w-1/2">
          <ul className="flex min-h-full flex-col justify-center gap-[5px]">
            {navigation.map((item, i) => (
              <li key={item.hash} className="gutter w-max overflow-hidden">
                <a
                  href={item.hash}
                  onClick={(event) => goTo(event, item.hash)}
                  style={{ animationDelay: `${0.1 + i * 0.05}s` }}
                  className="title-menu block animate-rise transition-opacity duration-300 [--rise-from:100px] hover:opacity-40"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="gutter absolute inset-x-0 bottom-5 z-10 flex items-center gap-2.5 max-md:hidden">
          <div className="animate-fade [animation-delay:0.5s]">
            <RollText href={contact.mapHref}>{`© ${brand.year} ${brand.name}. All rights reserved. Find us.`}</RollText>
          </div>
          <SocialLinks className="flex-[1_0_0px]" />
          <p className="label flex-[1_0_0px] animate-fade text-right [animation-delay:1s]">©{brand.year}</p>
        </div>
      </div>
    </dialog>
  );
}
