import * as React from "react";

/**
 * Top promo ribbon.
 *
 * @startingPoint section="Layout" subtitle="Top promo announcement ribbon" viewport="900x60"
 */
export interface AnnouncementBarProps {
  /** Bold Anton lead, e.g. "★ NEW: THE 2026 SEASON PASS". */
  lead?: string;
  /** Supporting line, e.g. "Every show, all year — from $199". */
  detail?: string;
  ctaLabel?: string;
  href?: string;
  /** Strip color. @default "yellow" */
  tone?: "yellow" | "pink" | "teal";
  style?: React.CSSProperties;
}

export function AnnouncementBar(props: AnnouncementBarProps): JSX.Element;
