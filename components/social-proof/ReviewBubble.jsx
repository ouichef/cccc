import React from "react";

/**
 * ReviewBubble — a tilted speech-bubble testimonial with a little rotated tail.
 * Fill in any brand color; combine several at varied sizes/tilts into a
 * "review cloud" (flex-wrap, centered).
 */
const TONE = {
  pink: { bg: "var(--cc-pink)", fg: "var(--cc-cream)", star: "var(--cc-cream)" },
  teal: { bg: "var(--cc-teal)", fg: "var(--cc-ink)", star: "var(--cc-ink)" },
  yellow: { bg: "var(--cc-yellow)", fg: "var(--cc-ink)", star: "var(--cc-ink)" },
  ink: { bg: "var(--cc-ink)", fg: "var(--cc-cream)", star: "var(--cc-yellow)" },
  cream: { bg: "var(--cc-cream)", fg: "var(--cc-ink)", star: "var(--cc-pink)" },
};

export function ReviewBubble({
  children,
  tone = "pink",
  source,
  tilt = -2,
  tail = "left", // "left" | "right"
  maxWidth = 300,
  size = "md", // "sm" | "md" | "lg"
  style,
}) {
  const t = TONE[tone] || TONE.pink;
  const outline = tone === "cream";
  const SZ = { sm: 14, md: 16, lg: 19 }[size] || 16;
  const pad = { sm: "16px 20px", md: "20px 24px", lg: "24px 28px" }[size] || "20px 24px";
  const tailSize = size === "lg" ? 20 : 18;
  return (
    <div
      style={{
        position: "relative",
        background: t.bg,
        color: t.fg,
        border: outline ? "2px solid var(--cc-ink)" : "none",
        borderRadius: "var(--radius-bubble)",
        padding: pad,
        maxWidth,
        transform: `rotate(${tilt}deg)`,
        ...style,
      }}
    >
      <div style={{ fontSize: size === "sm" ? 12 : 14, marginBottom: 6, color: t.star, letterSpacing: "0.05em" }}>
        {"\u2605\u2605\u2605\u2605\u2605"}
      </div>
      <p style={{ fontWeight: size === "lg" ? 700 : 600, fontSize: SZ, lineHeight: 1.35, margin: 0 }}>
        {children}
      </p>
      {source && (
        <div style={{ fontSize: 12, marginTop: 8, opacity: 0.75 }}>&mdash; {source}</div>
      )}
      <div
        style={{
          position: "absolute",
          bottom: -tailSize / 2,
          [tail === "left" ? "left" : "right"]: 32,
          width: tailSize,
          height: tailSize,
          background: t.bg,
          transform: "rotate(45deg)",
          borderRight: outline ? "2px solid var(--cc-ink)" : "none",
          borderBottom: outline ? "2px solid var(--cc-ink)" : "none",
        }}
      />
    </div>
  );
}
