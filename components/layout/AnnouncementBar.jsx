import React from "react";
import { Button } from "../buttons/Button.jsx";

/**
 * AnnouncementBar — the top promo ribbon. A full-width color strip with a bold
 * lead, a supporting line, and a compact CTA. Used to push the Season Pass.
 */
export function AnnouncementBar({
  lead,
  detail,
  ctaLabel,
  href = "#",
  tone = "yellow", // strip color
  style,
}) {
  const bg = {
    yellow: "var(--cc-yellow)",
    pink: "var(--cc-pink)",
    teal: "var(--cc-teal)",
  }[tone] || "var(--cc-yellow)";
  const fg = tone === "pink" ? "var(--cc-cream)" : "var(--cc-ink)";
  return (
    <div
      style={{
        background: bg,
        color: fg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        padding: "9px 40px",
        fontWeight: 700,
        fontSize: 13,
        flexWrap: "wrap",
        ...style,
      }}
    >
      {lead && (
        <span style={{ fontFamily: "var(--font-display)", letterSpacing: "0.06em" }}>{lead}</span>
      )}
      {detail && <span style={{ opacity: 0.8 }}>{detail}</span>}
      {ctaLabel && (
        <a
          href={href}
          style={{
            textDecoration: "none",
            background: "var(--cc-ink)",
            color: bg,
            fontFamily: "var(--font-display)",
            fontSize: 12,
            letterSpacing: "0.05em",
            padding: "6px 16px",
            borderRadius: "var(--radius-badge)",
          }}
        >
          {ctaLabel}
        </a>
      )}
    </div>
  );
}
