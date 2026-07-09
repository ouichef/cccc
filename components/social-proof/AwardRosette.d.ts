import * as React from "react";

/**
 * Prize-ribbon award badge.
 *
 * @startingPoint section="Social proof" subtitle="Prize-ribbon award badge" viewport="220x200"
 */
export interface AwardRosetteProps {
  /** Big value in the medallion, e.g. "×3", "4.9", "WIN". */
  value: React.ReactNode;
  /** Small label under the value inside the medallion, e.g. "Gold". */
  medalLabel?: string;
  /** Caption under the rosette. */
  caption?: string;
  subcaption?: string;
  /** Medallion color. @default "pink" */
  tone?: "pink" | "teal" | "yellow" | "cream";
  style?: React.CSSProperties;
}

export function AwardRosette(props: AwardRosetteProps): JSX.Element;
