import * as React from "react";

/**
 * Eyebrow + Anton section heading.
 *
 * @startingPoint section="Layout" subtitle="Eyebrow + section heading" viewport="700x160"
 */
export interface SectionHeadingProps {
  /** Optional eyebrow pill above the heading. */
  eyebrow?: string;
  eyebrowTone?: "pink" | "teal" | "yellow" | "cream" | "ink";
  children: React.ReactNode;
  /** @default "center" */
  align?: "center" | "left";
  /** Use light text (for dark grounds). @default false */
  onDark?: boolean;
  /** Font size (CSS length or var). @default var(--type-display) */
  size?: string;
  style?: React.CSSProperties;
}

export function SectionHeading(props: SectionHeadingProps): JSX.Element;
