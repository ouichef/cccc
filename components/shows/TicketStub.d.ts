import * as React from "react";

/**
 * The signature show card: photo panel + perforated ticket stub.
 *
 * @startingPoint section="Shows" subtitle="Show card with ticket-stub perforation" viewport="760x260"
 */
export interface TicketStubProps {
  /** Show name (rendered in Anton). */
  title: string;
  /** Category chip on the photo, e.g. "Matinee". */
  badge?: string;
  badgeTone?: "pink" | "teal" | "yellow" | "cream" | "ink";
  /** Mono meta line on the stub, e.g. "ADMIT ONE · THU–SUN". */
  meta?: string;
  blurb?: string;
  /** Placeholder label shown in the photo well. */
  photoLabel?: string;
  /** Diagonal hatch color for the photo placeholder. @default "pink" */
  hatch?: "pink" | "teal" | "yellow";
  /** "ticket" shows a Tickets CTA; "waitlist" shows a waitlist treatment. @default "ticket" */
  mode?: "ticket" | "waitlist";
  ctaLabel?: string;
  href?: string;
  /** Optional corner sticker, e.g. "SELLING FAST". */
  sticker?: string;
  /** Override CTA color (Button color). */
  accent?: "pink" | "teal" | "yellow" | "cream" | "ink";
  style?: React.CSSProperties;
}

export function TicketStub(props: TicketStubProps): JSX.Element;
