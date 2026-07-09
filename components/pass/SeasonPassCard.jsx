import React from "react";
import { Button } from "../buttons/Button.jsx";

/**
 * SeasonPassCard — the tiered Season-Pass purchase card. Ink card with a header
 * row, one or more price tiers (one can be highlighted "MOST POPULAR"), a CTA,
 * and a reassurance footnote. Designed to sit on the pink feature block.
 */
export function SeasonPassCard({
  eyebrow = "Season Pass",
  tiers = [],
  ctaLabel = "Get the Pass",
  ctaColor = "teal",
  href = "#",
  footnote,
  style,
}) {
  return (
    <div
      style={{
        background: "var(--cc-ink)",
        borderRadius: "var(--radius-block)",
        padding: 30,
        color: "var(--text-on-dark)",
        boxShadow: "var(--shadow-card)",
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 20,
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 16,
            letterSpacing: "0.06em",
            color: "var(--cc-yellow)",
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: "50%",
            background: "var(--cc-pink)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-display)",
            fontSize: 13,
            color: "var(--cc-ink)",
          }}
        >
          CC
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {tiers.map((t, i) => {
          const hot = t.highlight;
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                padding: "14px 16px",
                borderRadius: 10,
                position: "relative",
                background: hot ? "var(--cc-yellow)" : "rgba(250,243,224,.06)",
                color: hot ? "var(--cc-ink)" : "var(--text-on-dark)",
                border: hot ? "none" : "1px solid rgba(250,243,224,.12)",
              }}
            >
              {t.tag && (
                <div
                  style={{
                    position: "absolute",
                    top: -10,
                    right: 14,
                    background: "var(--cc-pink)",
                    color: "var(--cc-cream)",
                    fontFamily: "var(--font-display)",
                    fontSize: 10,
                    letterSpacing: "0.06em",
                    padding: "3px 10px",
                    borderRadius: 20,
                  }}
                >
                  {t.tag}
                </div>
              )}
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 20 }}>{t.name}</div>
                <div style={{ fontSize: 12, opacity: hot ? 0.7 : 1, color: hot ? undefined : "var(--cc-cream-055)" }}>
                  {t.detail}
                </div>
              </div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 26,
                  color: hot ? "var(--cc-ink)" : "var(--cc-teal)",
                }}
              >
                {t.price}
              </div>
            </div>
          );
        })}
      </div>

      <Button color={ctaColor} size="md" arrow href={href} style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
        {ctaLabel}
      </Button>
      {footnote && (
        <div style={{ textAlign: "center", marginTop: 10, fontSize: 12, color: "var(--cc-cream-055)" }}>
          {footnote}
        </div>
      )}
    </div>
  );
}
