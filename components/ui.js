import Link from "next/link";

// Small mono label used for metadata and section kickers (sentence case, never all caps)
export function Label({ as: Tag = "p", className = "", children }) {
  return <Tag className={`font-mono text-sm text-muted ${className}`}>{children}</Tag>;
}

const buttonBase =
  "inline-flex min-h-[48px] items-center px-6 font-medium no-underline transition-colors";
const buttonStyles = {
  primary: `${buttonBase} bg-ink text-paper hover:bg-ink-2`,
  secondary: `${buttonBase} border border-ink text-ink hover:bg-ink hover:text-paper`,
};

// Square-cornered button; uses next/link for internal routes, <a> otherwise
export function ButtonLink({ href, variant = "primary", external = false, download = false, children }) {
  const className = buttonStyles[variant];
  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  if (download || /^(mailto:|https?:)/.test(href) || href.endsWith(".pdf") || href.endsWith(".pptx")) {
    return (
      <a href={href} className={className} download={download || undefined}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

// Text link with an arrow, at least 44px tall for touch. `back` puts a left arrow first.
export function ArrowLink({ href, external = false, back = false, children }) {
  const className = "inline-flex min-h-[44px] items-center font-medium underline decoration-rule decoration-2 hover:decoration-ink";
  if (back) {
    return (
      <Link href={href} className={className}>
        <span aria-hidden="true">←&nbsp;</span>
        {children}
      </Link>
    );
  }
  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children} <span aria-hidden="true">&nbsp;↗</span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children} <span aria-hidden="true">&nbsp;→</span>
    </Link>
  );
}

export function SectionHeading({ id, children, className = "" }) {
  return (
    <h2 id={id} className={`font-serif text-[36px] font-medium leading-tight ${className}`}>
      {children}
    </h2>
  );
}
