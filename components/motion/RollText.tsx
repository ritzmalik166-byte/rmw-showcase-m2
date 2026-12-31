type RollTextProps = { children: string; href?: string; className?: string };

/** Small label that rolls up to a copy of itself on hover. A link when it has an `href`. */
export function RollText({ children, href, className = "" }: RollTextProps) {
  const Tag = href ? "a" : "span";
  const external = href?.startsWith("http");

  return (
    <Tag
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`label roll whitespace-pre ${className}`}
    >
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </Tag>
  );
}
