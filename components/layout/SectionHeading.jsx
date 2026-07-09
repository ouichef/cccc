import React from "react";
import { Badge } from "../badges/Badge.jsx";

/**
 * SectionHeading — the standard eyebrow + Anton heading block used to open a
 * section. Centered by default; pass align="left" for the split-header layout.
 */
export function SectionHeading({
  eyebrow,
  eyebrowTone = "yellow",
  children,
  align = "center",
  onDark = false,
  size = "var(--type-display)",
  style,
}) {
  return (
    <div style={{ textAlign: align, marginBottom: 30, ...style }}>
      {eyebrow && (
        <div style={{ marginBottom: 12 }}>
          <Badge tone={eyebrowTone} display>
            {eyebrow}
          </Badge>
        </div>
      )}
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: size,
          margin: 0,
          lineHeight: 1,
          color: onDark ? "var(--text-on-dark)" : "var(--text-on-light)",
        }}
      >
        {children}
      </h2>
    </div>
  );
}
