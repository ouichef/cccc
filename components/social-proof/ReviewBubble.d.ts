import * as React from "react";

/**
 * Tilted speech-bubble testimonial.
 *
 * @startingPoint section="Social proof" subtitle="Speech-bubble testimonial" viewport="340x200"
 */
export interface ReviewBubbleProps {
  children: React.ReactNode;
  /** Color. @default "pink" */
  tone?: "pink" | "teal" | "yellow" | "ink" | "cream";
  /** Attribution, e.g. "Google Review". */
  source?: string;
  /** Rotation in degrees. @default -2 */
  tilt?: number;
  /** Which side the tail points from. @default "left" */
  tail?: "left" | "right";
  maxWidth?: number;
  /** @default "md" */
  size?: "sm" | "md" | "lg";
  style?: React.CSSProperties;
}

export function ReviewBubble(props: ReviewBubbleProps): JSX.Element;
