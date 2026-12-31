import Image from "next/image";
import Link from "next/link";
import type { Ref } from "react";
import { brand, contact, navigation } from "@/config/site";

/** Full-screen menu. The native dialog handles Escape and keeps focus inside. */
export function MenuDialog({ ref }: { ref: Ref<HTMLDialogElement> }) {
  return (
    <dialog
      ref={ref}
      aria-label="Menu"
      className="m-0 h-dvh max-h-none w-full max-w-none bg-paper text-ink"
    >
      <div className="flex min-h-full flex-col px-5 pb-6">
        <div className="flex h-16 shrink-0 items-center justify-between">
          <Image src="/images/logo.png" alt={brand.name} width={94} height={21} unoptimized />
          <form method="dialog">
            <button className="label h-11 cursor-pointer hover:underline hover:underline-offset-4">Close</button>
          </form>
        </div>
        <nav aria-label="Main" className="my-auto py-10">
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={(event) => event.currentTarget.closest("dialog")?.close()}
                  className="title-section block w-fit py-2 decoration-2 underline-offset-8 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="label leading-[1.5]">{contact.address}</p>
      </div>
    </dialog>
  );
}
