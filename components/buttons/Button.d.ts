import * as React from "react";

/**
 * Can Can pill CTA button.
 *
 * @startingPoint section="Buttons" subtitle="Pill CTA in every brand color" viewport="700x120"
 */
export interface ButtonProps {
  children: React.ReactNode;
  /** Brand fill. @default "pink" */
  color?: "pink" | "teal" | "yellow" | "cream" | "ink";
  /** Solid fill or outlined. @default "solid" */
  variant?: "solid" | "outline";
  /** @default "md" */
  size?: "sm" | "md" | "lg";
  /** Append a trailing → arrow. @default false */
  arrow?: boolean;
  /** Render element. @default "a" */
  as?: "a" | "button";
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
}

export function Button(props: ButtonProps): JSX.Element;
