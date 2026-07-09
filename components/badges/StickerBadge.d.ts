import * as React from "react";

/**
 * Rotated sticker call-out.
 *
 * @startingPoint section="Badges" subtitle="Rotated sticker call-out" viewport="700x140"
 */
export interface StickerBadgeProps {
  children: React.ReactNode;
  /** Color. @default "pink" */
  tone?: "pink" | "teal" | "yellow" | "cream";
  /** Rotation in degrees. @default 4 */
  rotate?: number;
  style?: React.CSSProperties;
}

export function StickerBadge(props: StickerBadgeProps): JSX.Element;
