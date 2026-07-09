import React from "react";
import { AnnouncementBar } from "../../components/layout/AnnouncementBar.jsx";
import { Badge } from "../../components/badges/Badge.jsx";
import { Button } from "../../components/buttons/Button.jsx";
import { SiteNav, ReviewCloud, Footer } from "./Chrome.jsx";

/**
 * ShowDetail — a single production page (Lola). Hero, description, and a
 * date/price picker card that also cross-sells the Season Pass.
 */
export function ShowDetail({ go = () => {} }) {
  const dates = [["Fri, Oct 3", "8:00 PM", "$89"], ["Sat, Oct 4", "8:00 PM", "$99"], ["Sun, Oct 5", "7:00 PM", "$79"]];
  return (
    <div>
      <AnnouncementBar lead="★ NOW SHOWING · LOLA 2026" detail="Thu–Sun · Late Night" ctaLabel="Back to site →" tone="pink" />
      <SiteNav go={go} />

      <div style={{ position: "relative", height: 460, overflow: "hidden", background: "var(--cc-ink-panel)", backgroundImage: "var(--hatch-teal)", display: "flex", alignItems: "flex-end" }}>
        <span style={{ position: "absolute", top: 22, left: 40, font: "600 12px var(--font-mono)", letterSpacing: ".1em", color: "rgba(0,214,184,.7)" }}>[ Lola hero still — 1200×460 ]</span>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,transparent 30%,rgba(26,22,51,.9) 100%)" }} />
        <div style={{ position: "relative", padding: "0 40px 40px" }}>
          <div style={{ marginBottom: 14, display: "inline-block" }}><Badge tone="yellow">Evening · 21+</Badge></div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 88, lineHeight: 0.86, margin: 0, color: "var(--cc-cream)", textShadow: "var(--text-shadow-poster)" }}>LOLA 2026</h1>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 36, padding: "44px 40px" }}>
        <div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: ".16em", color: "var(--cc-pink)", marginBottom: 10 }}>ADMIT ONE · LATE NIGHT · 90 MIN</div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 38, margin: "0 0 14px" }}>THE FLAGSHIP LATE-NIGHT AFFAIR</h2>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--cc-ink)", maxWidth: 520 }}>Turn it up. Lola is the company's boldest evening — a sultry, high-voltage cabaret served alongside a full three-course dinner. Feathers, brass, and choreography an arm's length from your table.</p>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: "rgba(26,22,51,.7)", maxWidth: 520 }}>Doors at 5PM. Show at 8PM. 21+ after dark.</p>
          <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
            <Badge tone="pink">Dinner + Show</Badge><Badge tone="teal">Full Bar</Badge><Badge tone="yellow">Live Band</Badge>
          </div>
        </div>
        <div style={{ background: "var(--cc-ink)", borderRadius: "var(--radius-block)", padding: 28, color: "var(--cc-cream)", boxShadow: "var(--shadow-card)" }}>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 16, letterSpacing: ".06em", color: "var(--cc-yellow)", marginBottom: 16 }}>PICK YOUR NIGHT</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 18 }}>
            {dates.map((r, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderRadius: 10, background: "rgba(250,243,224,.06)", border: "1px solid rgba(250,243,224,.12)" }}>
                <div><div style={{ fontWeight: 600, fontSize: 14 }}>{r[0]}</div><div style={{ fontSize: 12, color: "rgba(250,243,224,.55)" }}>{r[1]}</div></div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "var(--cc-teal)" }}>{r[2]}</div>
              </div>
            ))}
          </div>
          <Button color="teal" size="md" arrow as="button" style={{ display: "flex", justifyContent: "center" }}>Buy Tickets</Button>
          <div style={{ textAlign: "center", marginTop: 10, fontSize: 12, color: "rgba(250,243,224,.55)" }}>Or see every show with the <a href="#" onClick={(e) => { e.preventDefault(); go("pass"); }} style={{ color: "var(--cc-yellow)" }}>Season Pass</a></div>
        </div>
      </div>

      <ReviewCloud />
      <Footer />
    </div>
  );
}
