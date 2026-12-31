import { ScrambleText } from "@/components/motion/ScrambleText";
import { socialLinks } from "@/config/site";

/** The short "IN, PH, EM" links, shown in the footer and the menu. */
export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`label flex justify-center gap-2.5 tracking-normal ${className}`}>
      {socialLinks.map(({ label, name, href }, i) => (
        <li key={label}>
          <a href={href} aria-label={name} className="block animate-fade" style={{ animationDelay: `${0.6 + i * 0.1}s` }}>
            <ScrambleText>{label}</ScrambleText>
            {i < socialLinks.length - 1 && ","}
          </a>
        </li>
      ))}
    </ul>
  );
}
