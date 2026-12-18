import { Fragment } from "react";
import Link from "next/link";

// Small inline arrows. Decorative: the link text carries the meaning.
const ARROWS = {
  right: "M2 8h11M9 4l4 4-4 4",
  down: "M8 2v11M4 9l4 4 4-4",
  left: "M14 8H3M7 4L3 8l4 4",
  ext: "M5 3h8v8M13 3L4 12",
};

export function Arrow({ direction = "right", className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`inline-block h-3.5 w-3.5 flex-none fill-none stroke-current stroke-[1.75] [stroke-linecap:round] [stroke-linejoin:round] ${className}`}
    >
      <path d={ARROWS[direction]} />
    </svg>
  );
}

// Bricolage Grotesque draws "~" almost flat; use this inside display type
export function Tilde() {
  return <span className="tl">~</span>;
}

// Short sentence-case kicker above a heading: deep brass on white, brass on the field
export function Eyebrow({ as: Tag = "p", className = "", children, ...rest }) {
  return (
    <Tag className={`eb ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

// Literal identifiers only. Long names may break after an underscore.
export function Mono({ children, nowrap = false }) {
  if (nowrap || typeof children !== "string") {
    return <code className={`mo ${nowrap ? "whitespace-nowrap" : ""}`}>{children}</code>;
  }
  const parts = children.split("_");
  return (
    <code className="mo">
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < parts.length - 1 && (
            <>
              _<wbr />
            </>
          )}
        </Fragment>
      ))}
    </code>
  );
}

const BUTTON =
  "inline-flex min-h-[48px] items-center justify-center whitespace-nowrap px-[22px] text-[16px] font-[650] no-underline transition-colors";
const VARIANTS = {
  light: "bg-on-field text-ink hover:bg-white", // on the field
  "light-outline": "border-[1.5px] border-on-field text-on-field hover:bg-on-field/10", // on the field
  dark: "bg-ink text-white hover:bg-ink-2",
  "dark-outline": "border-[1.5px] border-ink text-ink hover:bg-ink hover:text-white",
};

// Square-cornered button, 48px tall; next/link for internal routes, <a> otherwise
export function ButtonLink({ href, variant = "dark", external = false, download = false, className = "", children }) {
  const cls = `${BUTTON} ${VARIANTS[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (download || /^(mailto:|https?:)/.test(href) || /\.(pdf|pptx)$/.test(href)) {
    return (
      <a href={href} className={cls} download={download || undefined}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

// Underlined text link with an arrow, at least 44px tall for touch
export function ArrowLink({ href, external = false, direction, className = "", children }) {
  const cls = `al ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
        <Arrow direction="ext" className="ml-1.5" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (href.startsWith("#") || !href.startsWith("/") || /\.(png|pdf|pptx)$/.test(href)) {
    return (
      <a href={href} className={cls}>
        {children}
        <Arrow direction={direction || (href.startsWith("#") ? "down" : "right")} className="ml-1.5" />
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      <Arrow direction={direction || "right"} className="ml-1.5" />
    </Link>
  );
}

// "← All projects" at the top of a page band
export function BackLink({ href, children }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-[44px] items-center text-[15px] text-on-field-2 no-underline hover:text-on-field hover:underline"
    >
      <Arrow direction="left" className="mr-2" />
      {children}
    </Link>
  );
}

export function H2({ id, className = "", children }) {
  return (
    <h2 id={id} className={`d text-[30px] leading-[35px] lg:text-[40px] lg:leading-[46px] ${className}`}>
      {children}
    </h2>
  );
}

// Evidence marks: shape and label, never color alone. Filled = verified, half = observed, ring = untested.
export function Mark({ kind, size = 16 }) {
  const color = { verified: "#1D6B4C", observed: "#8C6A1F", untested: "#55675E" }[kind];
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" className="block flex-none">
      {kind === "verified" && <circle cx="8" cy="8" r="6.5" fill={color} />}
      {kind === "observed" && (
        <>
          <circle cx="8" cy="8" r="6" fill="none" stroke={color} strokeWidth="1.75" />
          <path d="M8 2 A6 6 0 0 0 8 14 Z" fill={color} />
        </>
      )}
      {kind === "untested" && <circle cx="8" cy="8" r="6" fill="none" stroke={color} strokeWidth="1.75" />}
    </svg>
  );
}

// A real screenshot, with an optional narrower crop for phones
export function Shot({ src, width, height, alt, phone, maxWidth, className = "" }) {
  return (
    <picture>
      {phone && <source media="(max-width: 639px)" srcSet={phone.src} width={phone.width} height={phone.height} />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className={`block h-auto w-full border border-rule ${className}`}
        style={maxWidth ? { maxWidth } : undefined}
      />
    </picture>
  );
}

// Bulleted list with small square markers
export function Bullets({ items, className = "" }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="relative pl-[22px]">
          <span aria-hidden="true" className="absolute left-0.5 top-[0.72em] h-1.5 w-1.5 bg-muted" />
          {item}
        </li>
      ))}
    </ul>
  );
}
