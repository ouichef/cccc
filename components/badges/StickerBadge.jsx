import React from "react";

/**
 * Sticker badge — a rotated, hand-pinned call-out that sits over photos and
 * corners ("WATCH A TASTE", "SELLING FAST"). Small poster-caps in a color chip.
 */
const TONE = {
  pink: { bg: "var(--cc-pink)", fg: "var(--cc-cream)" },
  teal: { bg: "var(--cc-teal)", fg: "var(--cc-ink)" },
  yellow: { bg: "var(--cc-yellow)", fg: "var(--cc-ink)" },
  cream: { bg: "var(--cc-cream)", fg: "var(--cc-ink)" },
};

export function StickerBadge({ children, tone = "pink", rotate = 4, style, ...rest }) {
  const t = TONE[tone] || TONE.pink;
  return (
    <span
      style={{
        display: "inline-block",
        background: t.bg,
        color: t.fg,
        fontFamily: "var(--font-display)",
        fontSize: 14,
        letterSpacing: "0.05em",
        lineHeight: 1.05,
        textAlign: "center",
        padding: "12px 18px",
        borderRadius: 8,
        transform: `rotate(${rotate}deg)`,
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
