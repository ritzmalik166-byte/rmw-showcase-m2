import { MagText } from "@/components/motion/MagText";
import { RevealLine } from "@/components/motion/RevealLine";
import { RollText } from "@/components/motion/RollText";
import { brand, contact, contactLinks, privacyPolicy } from "@/config/site";
import { SocialLinks } from "./SocialLinks";

/** One screen tall and see-through, so the page's pinned film shows behind it. */
export function Footer() {
  return (
    <footer id="contact" className="relative z-10 flex h-screen min-h-[480px] flex-col gap-2.5 overflow-hidden text-white">
      <h2 className="label gutter pt-5">Get in touch</h2>
      <address className="gutter not-italic">
        <ul className="flex flex-col gap-2.5">
          {contactLinks.map(({ label, note, href }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="flex w-max items-start gap-2.5"
              >
                <MagText text={label} className="title-contact" />
                <span className="label leading-[2] tracking-normal">{note}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="label mt-2.5 leading-[2] tracking-normal">{contact.address}</p>
      </address>

      <div className="absolute inset-x-0 bottom-25 flex flex-col gap-5 px-[15px] md:bottom-5 lg:px-5">
        <RevealLine className="bg-paper" />
        <div className="flex items-center gap-5">
          <div className="animate-fade [animation-delay:0.5s] max-lg:hidden">
            <RollText href={contact.mapHref}>{`© ${brand.year} 4design. All rights reserved. Find us.`}</RollText>
          </div>
          <SocialLinks className="flex-[1_0_0px]" />
          <p className="label flex-[1_0_0px] text-center max-lg:leading-[2] max-lg:tracking-normal lg:w-[238px] lg:flex-none lg:text-right">
            {privacyPolicy.href ? (
              <a href={privacyPolicy.href} className="hover:text-[#08f] hover:underline">{privacyPolicy.label}</a>
            ) : (
              privacyPolicy.label
            )}
          </p>
          <p className="label w-[121px] text-right max-lg:hidden">©{brand.year}</p>
        </div>
      </div>
    </footer>
  );
}
