import React from "react";

/**
 * Eyebrow / category pill — a small rounded label used above headings and on
 * cards ("MATINEE", "EVENING · 21+", "★ BEST VALUE"). Uppercase, tracked.
 */
const TONE = {
  pink: { bg: "var(--cc-pink)", fg: "var(--cc-ink)" },
  teal: { bg: "var(--cc-teal)", fg: "var(--cc-ink)" },
  yellow: { bg: "var(--cc-yellow)", fg: "var(--cc-ink)" },
  cream: { bg: "var(--cc-cream)", fg: "var(--cc-ink)" },
  ink: { bg: "var(--cc-ink)", fg: "var(--cc-yellow)" },
};

export function Badge({ children, tone = "pink", display = false, style, ...rest }) {
  const t = TONE[tone] || TONE.pink;
  return (
    <span
      style={{
        display: "inline-block",
        background: t.bg,
        color: t.fg,
        fontFamily: display ? "var(--font-display)" : "var(--font-text)",
        fontWeight: display ? undefined : 700,
        fontSize: display ? 13 : 11,
        letterSpacing: "var(--tracking-eyebrow)",
        textTransform: "uppercase",
        padding: display ? "7px 16px" : "5px 12px",
        borderRadius: display ? "var(--radius-badge)" : 20,
        lineHeight: 1,
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
