"use client";

import { useLenis } from "lenis/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { RollText } from "@/components/motion/RollText";
import { brand } from "@/config/site";
import { MenuDialog } from "./MenuDialog";

export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const [hidden, setHidden] = useState(false);

  // Slide away while scrolling down, come back on the way up.
  useEffect(() => {
    let last = window.scrollY;
    let turn = last;
    let down = false;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > last !== down) {
        down = y > last;
        turn = last;
      }
      last = y;
      if (Math.abs(y - turn) >= 4) setHidden(down);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMenu = () => {
    lenis?.stop();
    menu.current?.showModal();
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 bg-paper transition-transform duration-500 ease-header has-focus-visible:translate-y-0 ${hidden ? "-translate-y-16" : ""}`}
      >
        <div className="gutter flex items-center gap-2.5 py-4 md:py-5">
          <div className="flex-[3_0_0px]">
            <Link href="/" aria-label={`${brand.name} home`} className="block w-fit">
              <Image src="/images/logo.png" alt="" width={94} height={21} loading="eager" unoptimized className="h-[18.6px] w-[94px] object-cover" />
            </Link>
          </div>
          <p className="label flex-[4_0_0px] max-md:hidden">{brand.role}</p>
          <p className="label flex-[4_0_0px] max-md:hidden">{brand.location}</p>
          <div className="flex flex-[1_0_0px] justify-end">
            <button type="button" aria-haspopup="dialog" onClick={openMenu} className="-m-3 cursor-pointer p-3">
              <RollText>Menu</RollText>
            </button>
          </div>
        </div>
      </header>
      <MenuDialog ref={menu} />
    </>
  );
}
