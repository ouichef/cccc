import React from "react";
import { AnnouncementBar } from "../../components/layout/AnnouncementBar.jsx";
import { SectionHeading } from "../../components/layout/SectionHeading.jsx";
import { Badge } from "../../components/badges/Badge.jsx";
import { Button } from "../../components/buttons/Button.jsx";
import { SeasonPassCard } from "../../components/pass/SeasonPassCard.jsx";
import { SiteNav, ReviewCloud, Footer } from "./Chrome.jsx";

/**
 * SeasonPass — the dedicated Season-Pass landing/checkout page. Three tiers,
 * a perks grid, social proof, and a closing CTA.
 */
export function SeasonPass({ go = () => {} }) {
  const perks = [
    ["Every show", "All 2026 productions, as many times as you like."],
    ["Priority seating", "Best tables, booked before general release."],
    ["Zero fees", "No per-ticket booking charges, ever."],
    ["Guest nights", "Bring a +1 free on select evenings."],
  ];
  return (
    <div>
      <AnnouncementBar lead="★ THE 2026 SEASON PASS" detail="Every show, all year" ctaLabel="Back to site →" tone="teal" />
      <SiteNav go={go} />

      <div style={{ background: "var(--cc-ink)", padding: "64px 40px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -40, left: -30, width: 180, height: 180, borderRadius: "50%", background: "var(--cc-pink)", opacity: 0.3 }} />
        <div style={{ position: "absolute", bottom: -50, right: -20, width: 200, height: 200, borderRadius: "50%", background: "var(--cc-teal)", opacity: 0.25 }} />
        <div style={{ position: "relative" }}>
          <div style={{ marginBottom: 16, display: "inline-block" }}><Badge tone="yellow" display>★ Members Save 30%</Badge></div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 76, lineHeight: 0.88, margin: "0 0 14px", color: "var(--cc-cream)", textShadow: "var(--text-shadow-poster)" }}>ONE PASS.<br />EVERY SHOW.</h1>
          <p style={{ color: "rgba(250,243,224,.75)", fontWeight: 500, fontSize: 18, maxWidth: 520, margin: "0 auto" }}>The whole 2026 season, all year long. Priority seats, no fees, and a standing invite to every opening night.</p>
        </div>
      </div>

      <div style={{ padding: "48px 40px", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24, alignItems: "start" }}>
        <SeasonPassCard eyebrow="Solo" tiers={[{ name: "SOLO", detail: "1 seat, every show", price: "$199" }]} ctaLabel="Get Solo" ctaColor="teal" footnote="Pays for itself in 3 shows" />
        <SeasonPassCard eyebrow="Duo" tiers={[{ name: "DUO", detail: "2 seats, date-night ready", price: "$349", highlight: true, tag: "MOST POPULAR" }]} ctaLabel="Get Duo" ctaColor="pink" footnote="Best for couples" />
        <SeasonPassCard eyebrow="Crew" tiers={[{ name: "CREW", detail: "4 seats, bring the party", price: "$629" }]} ctaLabel="Get Crew" ctaColor="yellow" footnote="Bachelorette-approved" />
      </div>

      <div style={{ padding: "0 40px 20px" }}>
        <SectionHeading eyebrow="Every perk">WHAT'S INCLUDED</SectionHeading>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
          {perks.map((p, i) => (
            <div key={i} style={{ background: "var(--cc-ink)", borderRadius: "var(--radius-card)", padding: 24, color: "var(--cc-cream)" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--cc-yellow)", marginBottom: 8 }}>{p[0]}</div>
              <div style={{ fontSize: 14, color: "rgba(250,243,224,.7)", lineHeight: 1.5 }}>{p[1]}</div>
            </div>
          ))}
        </div>
      </div>

      <ReviewCloud />
      <div style={{ margin: "36px 40px 40px", textAlign: "center" }}>
        <Button color="pink" size="lg" arrow as="button" onClick={() => go("home")}>Get Your Pass</Button>
      </div>
      <Footer />
    </div>
  );
}
