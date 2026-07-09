import React from "react";

/**
 * AwardRosette — a prize ribbon: a colored medallion with a big value + label
 * and two little ribbon tails, plus a caption + sub-caption beneath. Group four
 * across on the ink trophy-shelf band.
 */
const TONE = {
  pink: { bg: "var(--cc-pink)", ring: "var(--ring-pink)" },
  teal: { bg: "var(--cc-teal)", ring: "var(--ring-teal)" },
  yellow: { bg: "var(--cc-yellow)", ring: "var(--ring-yellow)" },
  cream: { bg: "var(--cc-cream)", ring: "0 0 0 6px rgba(250,243,224,.25)" },
};

export function AwardRosette({
  value,
  medalLabel,
  caption,
  subcaption,
  tone = "pink",
  style,
}) {
  const t = TONE[tone] || TONE.pink;
  return (
    <div style={{ textAlign: "center", ...style }}>
      <div
        style={{
          width: 112,
          height: 112,
          margin: "0 auto 14px",
          borderRadius: "50%",
          background: t.bg,
          color: "var(--cc-ink)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: t.ring,
          position: "relative",
        }}
      >
        <div style={{ fontFamily: "var(--font-display)", fontSize: 30, lineHeight: 0.9 }}>{value}</div>
        {medalLabel && (
          <div style={{ fontWeight: 700, fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase" }}>
            {medalLabel}
          </div>
        )}
        <div
          style={{
            position: "absolute",
            bottom: -14,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 4,
          }}
        >
          <span style={{ width: 10, height: 20, background: t.bg }} />
          <span style={{ width: 10, height: 20, background: t.bg }} />
        </div>
      </div>
      {caption && (
        <div style={{ fontWeight: 700, fontSize: 13, color: "var(--text-on-dark)", marginTop: 8 }}>{caption}</div>
      )}
      {subcaption && <div style={{ fontSize: 12, color: "var(--cc-cream-060, rgba(250,243,224,.6))" }}>{subcaption}</div>}
    </div>
  );
}
