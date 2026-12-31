import Link from "next/link";
import type { ReactNode } from "react";

type TextLinkProps = { href?: string; children: ReactNode; className?: string };

/** Link with a hover underline. Renders plain text when there is no destination yet. */
export function TextLink({ href, children, className = "" }: TextLinkProps) {
  if (!href) return <span className={className}>{children}</span>;

  const external = href.startsWith("http");

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`decoration-1 underline-offset-4 hover:underline ${className}`}
    >
      {children}
    </Link>
  );
}
