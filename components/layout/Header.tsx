"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { brand } from "@/config/site";
import { MenuDialog } from "./MenuDialog";

export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const [hidden, setHidden] = useState(false);

  // Slide away while scrolling down, come back on the way up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 80);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 bg-paper transition-transform duration-300 focus-within:translate-y-0 motion-reduce:transition-none ${hidden ? "-translate-y-full" : ""}`}
      >
        <div className="grid h-16 grid-cols-2 items-center gap-x-5 px-5 md:grid-cols-4">
          <Link href="/" aria-label={`${brand.name} home`} className="w-fit">
            <Image src="/images/logo.png" alt="" width={94} height={21} loading="eager" unoptimized />
          </Link>
          <p className="label max-md:hidden">{brand.role}</p>
          <p className="label text-center max-md:hidden lg:pr-[22px]">{brand.location}</p>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
            className="label h-11 cursor-pointer justify-self-end hover:underline hover:underline-offset-4"
          >
            Menu
          </button>
        </div>
      </header>
      <MenuDialog ref={menu} />
    </>
  );
}
