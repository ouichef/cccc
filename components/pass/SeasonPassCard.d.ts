import * as React from "react";

export interface PassTier {
  name: string;
  detail?: string;
  price: string;
  /** Highlight this tier (yellow fill). */
  highlight?: boolean;
  /** Small ribbon tag, e.g. "MOST POPULAR". */
  tag?: string;
}

/**
 * Tiered Season-Pass purchase card.
 *
 * @startingPoint section="Pass" subtitle="Tiered Season-Pass card" viewport="420x360"
 */
export interface SeasonPassCardProps {
  eyebrow?: string;
  tiers: PassTier[];
  ctaLabel?: string;
  ctaColor?: "pink" | "teal" | "yellow" | "cream" | "ink";
  href?: string;
  footnote?: string;
  style?: React.CSSProperties;
}

export function SeasonPassCard(props: SeasonPassCardProps): JSX.Element;
