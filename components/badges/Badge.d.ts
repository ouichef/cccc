import * as React from "react";

/**
 * Eyebrow / category pill.
 *
 * @startingPoint section="Badges" subtitle="Eyebrow & category pills" viewport="700x120"
 */
export interface BadgeProps {
  children: React.ReactNode;
  /** Color. @default "pink" */
  tone?: "pink" | "teal" | "yellow" | "cream" | "ink";
  /** Larger Anton "display" pill (for eyebrows) vs small Space Grotesk chip. @default false */
  display?: boolean;
  style?: React.CSSProperties;
}

export function Badge(props: BadgeProps): JSX.Element;
