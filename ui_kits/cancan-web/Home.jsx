import React from "react";
import { AnnouncementBar } from "../../components/layout/AnnouncementBar.jsx";
import { SectionHeading } from "../../components/layout/SectionHeading.jsx";
import { Badge } from "../../components/badges/Badge.jsx";
import { StickerBadge } from "../../components/badges/StickerBadge.jsx";
import { Button } from "../../components/buttons/Button.jsx";
import { TicketStub } from "../../components/shows/TicketStub.jsx";
import { SeasonPassCard } from "../../components/pass/SeasonPassCard.jsx";
import { AwardRosette } from "../../components/social-proof/AwardRosette.jsx";
import { SiteNav, ReviewCloud, Footer } from "./Chrome.jsx";

const HATCH = { pink: "var(--hatch-pink)", teal: "var(--hatch-teal)", yellow: "var(--hatch-yellow)" };

/**
 * Home — the Can Can marketing homepage. Conversion-first: ticket + Season-Pass
 * CTAs recur at the ribbon, nav, hero, mid-page and footer. `go(page)` navigates
 * the kit ("home" | "pass" | "show").
 */
export function Home({ go = () => {} }) {
  return (
    <div>
      <AnnouncementBar lead="★ NEW: THE 2026 SEASON PASS" detail="Every show, all year — from $199" ctaLabel="Claim Yours →" tone="yellow" />
      <SiteNav go={go} />

      {/* Hero */}
      <div style={{ position: "relative", height: 580, overflow: "hidden", background: "var(--cc-ink-panel)", backgroundImage: "var(--hatch-pink)", display: "flex", alignItems: "flex-end" }}>
        <span style={{ position: "absolute", top: 22, left: 40, font: "600 12px var(--font-mono)", letterSpacing: ".1em", color: "rgba(255,210,63,.7)" }}>[ full-bleed show photo, 1200×580 ]</span>
        <div style={{ position: "absolute", top: "48%", left: "50%", transform: "translate(-50%,-60%)", width: 88, height: 88, borderRadius: "50%", background: "rgba(255,210,63,.95)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "var(--shadow-float)" }}><span style={{ fontSize: 26, color: "var(--cc-ink)", marginLeft: 5 }}>▶</span></div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(26,22,51,.25) 0%,transparent 32%,rgba(26,22,51,.88) 100%)" }} />
        <div style={{ position: "absolute", top: 32, right: 36 }}><StickerBadge tone="pink" rotate={4}>WATCH<br />A TASTE</StickerBadge></div>
        <div style={{ position: "relative", padding: "0 40px 44px", width: "100%" }}>
          <div style={{ marginBottom: 18, transform: "rotate(-1.5deg)", display: "inline-block" }}><Badge tone="yellow" display>★ Award-Winning Dinner Theatre</Badge></div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 92, lineHeight: 0.86, margin: 0, color: "var(--cc-cream)", textShadow: "var(--text-shadow-poster)" }}>SEE IT TO<br />BELIEVE IT</h1>
          <div style={{ display: "flex", gap: 14, marginTop: 24 }}>
            <Button color="teal" size="lg" as="button" onClick={() => go("show")}>BUY TICKETS</Button>
            <Button color="cream" variant="outline" size="lg" as="button" style={{ color: "var(--cc-cream)", borderColor: "rgba(250,243,224,.6)" }}>▶ WATCH TRAILER</Button>
          </div>
        </div>
      </div>

      {/* Season Pass feature */}
      <div style={{ background: "var(--cc-pink)", padding: "46px 40px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -50, right: -30, width: 220, height: 220, borderRadius: "50%", background: "var(--cc-yellow)", opacity: 0.9 }} />
        <div style={{ position: "absolute", bottom: -60, right: 180, width: 120, height: 120, borderRadius: "50%", background: "var(--cc-teal)", opacity: 0.85 }} />
        <div style={{ position: "relative", display: "grid", gridTemplateColumns: "1.1fr .9fr", gap: 36, alignItems: "center" }}>
          <div>
            <div style={{ marginBottom: 16 }}><Badge tone="ink" display>★ Best Value · Members Save 30%</Badge></div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 60, lineHeight: 0.9, margin: "0 0 14px", color: "var(--cc-cream)", textShadow: "var(--text-shadow-poster-ink)" }}>THE 2026<br />SEASON PASS</h2>
            <p style={{ fontSize: 16, fontWeight: 500, lineHeight: 1.6, color: "var(--cc-ink)", margin: "0 0 22px", maxWidth: 440 }}>One pass, every production all year — Spectacular, Lola, Zombie Cheerleaders &amp; more. Priority seating, no booking fees, and a standing invite to opening nights.</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 20px" }}>
              {["Every show, all year", "Priority seating", "No booking fees", "Bring-a-guest nights"].map((t, i) => (
                <li key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600, fontSize: 14, color: "var(--cc-ink)" }}><span style={{ color: "var(--cc-teal)", fontSize: 18 }}>✓</span> {t}</li>
              ))}
            </ul>
          </div>
          <SeasonPassCard
            tiers={[
              { name: "SOLO", detail: "1 seat, every show", price: "$199" },
              { name: "DUO", detail: "2 seats, date-night ready", price: "$349", highlight: true, tag: "MOST POPULAR" },
            ]}
            ctaLabel="Get the Pass" footnote="Pays for itself in 3 shows" />
        </div>
      </div>

      {/* What's playing */}
      <div style={{ padding: "44px 40px 20px" }}>
        <SectionHeading>WHAT'S PLAYING</SectionHeading>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <TicketStub title="SPECTACULAR" badge="Matinee" badgeTone="pink" hatch="pink" meta="ADMIT ONE · THU–SUN" photoLabel="[ Spectacular still ]" blurb="The greatest-hits revue. Your gateway to cabaret." />
          <TicketStub title="LOLA" badge="Evening · 21+" badgeTone="yellow" hatch="teal" accent="pink" meta="ADMIT ONE · LATE NIGHT" photoLabel="[ Lola still ]" blurb="The flagship late-night blowout with full dinner." />
          <TicketStub title="ZOMBIE CHEERLEADERS FROM HELL" mode="waitlist" badge="Up Next · October" badgeTone="yellow" hatch="yellow" sticker="SELLING FAST" meta="JOIN THE LINE · NOT YET ON SALE" photoLabel="[ Zombie Cheerleaders still ]" blurb="A cult-favorite Halloween spectacle. Get first dibs before tickets drop." />
        </div>
        <div style={{ marginTop: 22, display: "flex", alignItems: "center", gap: 18, background: "var(--cc-ink)", border: "2px dashed var(--cc-yellow)", borderRadius: "var(--radius-card)", padding: "18px 24px" }}>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 15, color: "var(--cc-yellow)", letterSpacing: ".04em" }}>WANT IT ALL?</div>
          <div style={{ flex: 1, color: "rgba(250,243,224,.8)", fontWeight: 500, fontSize: 14 }}>The Season Pass gets you into every show above — and everything else in 2026.</div>
          <Button color="yellow" size="sm" arrow as="button" onClick={() => go("pass")}>SEE PASS OPTIONS</Button>
        </div>
      </div>

      {/* Gallery */}
      <div style={{ background: "var(--cc-teal)", padding: 40 }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 18 }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 32, margin: 0, color: "var(--cc-ink)" }}>A TASTE OF THE ROOM</h2>
          <a href="#" style={{ textDecoration: "none", fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: ".08em", color: "var(--cc-ink)", borderBottom: "2px solid var(--cc-ink)", paddingBottom: 2 }}>Full gallery →</a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gridTemplateRows: "130px 130px", gap: 12 }}>
          {[["pink", true], ["teal", false], ["yellow", false], ["yellow", false], ["pink", false]].map((t, i) => (
            <div key={i} style={{ gridRow: i === 0 ? "span 2" : "auto", borderRadius: "var(--radius-photo)", background: "var(--cc-ink)", backgroundImage: HATCH[t[0]], display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(250,243,224,.5)", font: "600 11px var(--font-mono)" }}>{t[1] ? "[ photo ]" : ""}</div>
          ))}
        </div>
      </div>

      {/* Trophy shelf */}
      <div style={{ margin: "40px 40px 0", background: "var(--cc-ink)", borderRadius: "var(--radius-block)", padding: "44px 40px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -40, right: -30, width: 150, height: 150, borderRadius: "50%", background: "var(--cc-pink)", opacity: 0.28 }} />
        <SectionHeading eyebrow="No big deal, but…" eyebrowTone="yellow" onDark>WE'VE GOT A TROPHY SHELF</SectionHeading>
        <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}>
          <AwardRosette tone="pink" value="×3" medalLabel="Gold" caption="Best of the PNW" subcaption="'23 · '24 · '25" />
          <AwardRosette tone="teal" value="WIN" medalLabel="Award" caption="BroadwayWorld" subcaption="Best Cabaret" />
          <AwardRosette tone="yellow" value="★" medalLabel="Choice" caption="OpenTable" subcaption="Diners' Choice" />
          <AwardRosette tone="cream" value="4.9" medalLabel="on Google" caption="2,000+ Reviews" subcaption="★★★★★ avg" />
        </div>
      </div>

      <ReviewCloud />

      {/* CTA */}
      <div style={{ margin: "36px 40px 40px", background: "var(--cc-ink)", borderRadius: "var(--radius-block)", padding: 46, textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -30, left: -30, width: 140, height: 140, borderRadius: "50%", background: "var(--cc-pink)", opacity: 0.4 }} />
        <div style={{ position: "absolute", bottom: -40, right: -20, width: 160, height: 160, borderRadius: "50%", background: "var(--cc-teal)", opacity: 0.4 }} />
        <div style={{ position: "relative" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 50, color: "var(--cc-yellow)", margin: "0 0 8px" }}>COME SEE FOR YOURSELF</h2>
          <p style={{ color: "rgba(250,243,224,.75)", fontWeight: 500, margin: "0 0 24px" }}>Thu–Sun · 5PM to close · 95 Pine St, Pike Place Market</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center" }}>
            <Button color="cream" size="lg" as="button" onClick={() => go("show")}>GRAB TICKETS</Button>
            <Button color="yellow" size="lg" as="button" onClick={() => go("pass")}>GET SEASON PASS</Button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
