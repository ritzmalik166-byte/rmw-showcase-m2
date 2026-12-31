import { LoopVideo } from "@/components/ui/LoopVideo";
import { TextLink } from "@/components/ui/TextLink";
import { brand, contact, contactLinks, privacyPolicy } from "@/config/site";

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative isolate flex min-h-svh scroll-mt-0 flex-col bg-ink px-5 pt-5 text-white"
    >
      <LoopVideo name="forest" className="absolute inset-0 -z-10 size-full object-cover" />

      <h2 className="label font-semibold">Get in touch</h2>
      <address className="mt-2 not-italic">
        <ul>
          {contactLinks.map(({ label, note, href }) => (
            <li key={label} className="flex items-start gap-2">
              <TextLink href={href} className="title-contact decoration-2 underline-offset-8">
                {label}
              </TextLink>
              <span className="label mt-[0.6em] font-semibold max-sm:text-[10px]">{note}</span>
            </li>
          ))}
        </ul>
        <p className="label mt-2 leading-[1.5] tracking-normal font-semibold">{contact.address}</p>
      </address>

      <div className="label mt-auto pt-16 tracking-normal font-semibold">
        <div className="grid gap-x-5 gap-y-4 border-t border-white py-5 max-md:pr-16 md:grid-cols-[1fr_auto_1fr]">
          <p className="leading-[1.3]">© {brand.year} 4design. All rights reserved. Find us.</p>
          <p className="leading-[1.3]">IN, PH, EM</p>
          <div className="flex gap-x-10 leading-[1.3] md:justify-end lg:gap-x-[98px]">
            <TextLink href={privacyPolicy.href}>{privacyPolicy.label}</TextLink>
            <p>©{brand.year}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
