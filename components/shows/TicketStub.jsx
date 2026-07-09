import React from "react";
import { Badge } from "../badges/Badge.jsx";
import { StickerBadge } from "../badges/StickerBadge.jsx";
import { Button } from "../buttons/Button.jsx";

/**
 * TicketStub — the signature show card. A large photo panel (left) joined by a
 * dashed perforation to an info stub (right) with meta, title, blurb and CTA.
 * `mode="waitlist"` swaps the ticket CTA for a waitlist treatment.
 */
const HATCH = {
  pink: "var(--hatch-pink)",
  teal: "var(--hatch-teal)",
  yellow: "var(--hatch-yellow)",
};

export function TicketStub({
  title,
  badge,
  badgeTone = "pink",
  meta,
  blurb,
  photoLabel,
  hatch = "pink",
  mode = "ticket", // "ticket" | "waitlist"
  ctaLabel,
  href = "#",
  sticker,
  accent, // override CTA / meta accent color; defaults by mode
  style,
}) {
  const isWait = mode === "waitlist";
  const ctaColor = accent || (isWait ? "yellow" : "teal");
  const metaColor = isWait ? "var(--cc-yellow)" : "var(--cc-teal)";
  const perf = isWait ? "rgba(255,210,63,.5)" : "var(--ticket-perf)";
  return (
    <div
      style={{
        display: "flex",
        background: "var(--surface-card)",
        borderRadius: "var(--radius-card)",
        overflow: "hidden",
        minHeight: 220,
        ...style,
      }}
    >
      {/* photo panel */}
      <div
        style={{
          flex: 1,
          position: "relative",
          background: "var(--cc-ink-panel)",
          backgroundImage: HATCH[hatch] || HATCH.pink,
          display: "flex",
          alignItems: "flex-end",
          padding: 18,
        }}
      >
        {photoLabel && (
          <span
            style={{
              position: "absolute",
              top: 16,
              left: 18,
              font: "600 11px var(--font-mono)",
              color: "var(--cc-cream-055)",
            }}
          >
            {photoLabel}
          </span>
        )}
        {sticker && (
          <div style={{ position: "absolute", top: 14, right: 16 }}>
            <StickerBadge tone="cream" rotate={4}>
              {sticker}
            </StickerBadge>
          </div>
        )}
        {badge && <Badge tone={badgeTone}>{badge}</Badge>}
      </div>

      {/* info stub */}
      <div
        style={{
          flex: "none",
          width: 320,
          borderLeft: `3px dashed ${perf}`,
          padding: "26px 28px",
          color: "var(--text-on-dark)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {meta && (
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              letterSpacing: "var(--tracking-meta)",
              color: metaColor,
              marginBottom: 6,
            }}
          >
            {meta}
          </div>
        )}
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 34,
            lineHeight: 0.95,
            margin: "0 0 8px",
          }}
        >
          {title}
        </h3>
        {blurb && (
          <p
            style={{
              color: "var(--cc-cream-070)",
              fontSize: 14,
              lineHeight: 1.5,
              margin: "0 0 18px",
            }}
          >
            {blurb}
          </p>
        )}
        <Button color={ctaColor} size="sm" arrow href={href} style={{ alignSelf: "flex-start" }}>
          {ctaLabel || (isWait ? "Join Waitlist" : "Tickets")}
        </Button>
      </div>
    </div>
  );
}
