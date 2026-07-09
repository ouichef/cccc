import React from "react";

/**
 * Can Can pill button — the workhorse CTA.
 * Solid or outline, in any brand color, three sizes. Renders an <a> by default
 * (most CTAs are links) or a <button> when `as="button"`.
 */
const FILL = {
  pink: { bg: "var(--cc-pink)", fg: "var(--cc-ink)" },
  teal: { bg: "var(--cc-teal)", fg: "var(--cc-ink)" },
  yellow: { bg: "var(--cc-yellow)", fg: "var(--cc-ink)" },
  cream: { bg: "var(--cc-cream)", fg: "var(--cc-ink)" },
  ink: { bg: "var(--cc-ink)", fg: "var(--cc-cream)" },
};

const SIZE = {
  sm: { fontSize: 14, padding: "11px 24px" },
  md: { fontSize: 16, padding: "15px 34px" },
  lg: { fontSize: 20, padding: "17px 44px" },
};

export function Button({
  children,
  color = "pink",
  variant = "solid",
  size = "md",
  arrow = false,
  as = "a",
  href = "#",
  onClick,
  style,
  ...rest
}) {
  const fill = FILL[color] || FILL.pink;
  const sz = SIZE[size] || SIZE.md;
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    fontFamily: "var(--font-display)",
    letterSpacing: "0.04em",
    textDecoration: "none",
    borderRadius: "var(--radius-pill)",
    cursor: "pointer",
    lineHeight: 1,
    transition: "transform var(--dur) var(--ease-pop), filter var(--dur)",
    fontSize: sz.fontSize,
    padding: sz.padding,
    ...(variant === "outline"
      ? {
          background: "transparent",
          color: fill.bg,
          border: `2px solid ${fill.bg}`,
        }
      : { background: fill.bg, color: fill.fg, border: "2px solid transparent" }),
    ...style,
  };
  const Tag = as;
  return (
    <Tag
      href={as === "a" ? href : undefined}
      onClick={onClick}
      style={base}
      onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "")}
      onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(0.94)")}
      onMouseLeave={(e) => {
        e.currentTarget.style.filter = "";
        e.currentTarget.style.transform = "";
      }}
      {...rest}
    >
      {children}
      {arrow && <span aria-hidden="true">&rarr;</span>}
    </Tag>
  );
}
