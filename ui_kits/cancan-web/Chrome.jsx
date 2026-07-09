import React from "react";
import { Button } from "../../components/buttons/Button.jsx";
import { SectionHeading } from "../../components/layout/SectionHeading.jsx";
import { ReviewBubble } from "../../components/social-proof/ReviewBubble.jsx";

/**
 * Shared site chrome for the Can Can web kit: the top nav, the review cloud
 * section, and the footer. Kept in one file so screens compose them consistently.
 */

export function SiteNav({ go = () => {} }) {
  const items = [["home", "Shows"], ["pass", "Season Pass"], ["show", "Menus"], ["home", "Bistro"], ["home", "Visit"]];
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 40px", background: "var(--cc-ink)", color: "var(--cc-cream)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => go("home")}>
        <div style={{ width: 38, height: 38, borderRadius: "50%", background: "var(--cc-pink)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontSize: 16, color: "var(--cc-ink)" }}>CC</div>
        <span style={{ fontFamily: "var(--font-display)", fontSize: 20, letterSpacing: ".03em" }}>CAN CAN</span>
      </div>
      <div style={{ display: "flex", gap: 24 }}>
        {items.map((it, i) => (
          <button key={i} onClick={() => go(it[0])} style={{ background: "none", border: "none", color: "inherit", fontFamily: "var(--font-text)", fontWeight: 600, fontSize: 13, textTransform: "uppercase", letterSpacing: ".05em", cursor: "pointer", padding: 0 }}>{it[1]}</button>
        ))}
      </div>
      <Button color="teal" size="sm" as="button" onClick={() => go("pass")}>GET TICKETS</Button>
    </div>
  );
}

export function ReviewCloud() {
  return (
    <div style={{ padding: "48px 40px 20px" }}>
      <SectionHeading eyebrow="★ 2,000+ Five-Star Reviews" eyebrowTone="teal">DON'T TAKE OUR WORD FOR IT</SectionHeading>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: 18, maxWidth: 1040, margin: "0 auto" }}>
        <ReviewBubble tone="pink" source="Google Review" tilt={-2} maxWidth={300}>&ldquo;Best show I have ever been to. Worth all my money.&rdquo;</ReviewBubble>
        <ReviewBubble tone="ink" size="sm" tail="right" tilt={2} maxWidth={220}>&ldquo;Ten out of ten. I never knew what to expect next.&rdquo;</ReviewBubble>
        <ReviewBubble tone="yellow" size="lg" tilt={-1} source="Yelp Review" maxWidth={340}>&ldquo;Wild, glamorous, unforgettable. We're already booking again.&rdquo;</ReviewBubble>
        <ReviewBubble tone="teal" tilt={2} source="TripAdvisor" maxWidth={290}>&ldquo;A cozy, unique venue and a stellar, wild performance.&rdquo;</ReviewBubble>
        <ReviewBubble tone="cream" size="sm" tilt={-2.5} maxWidth={230}>&ldquo;The costumes, the dancing, the singing — all of it!&rdquo;</ReviewBubble>
        <ReviewBubble tone="pink" tilt={1.5} maxWidth={250}>&ldquo;Our whole bachelorette group is obsessed.&rdquo;</ReviewBubble>
      </div>
    </div>
  );
}

export function Footer() {
  const cols = [
    ["EXPERIENCE", ["Shows & Tickets", "Season Pass", "Dinner Menus", "The Bistro & Bar", "Private Events"]],
    ["VISIT", ["95 Pine Street", "Pike Place Market", "Seattle, WA 98101", "Thu–Sun · 5PM–Close"]],
    ["CONNECT", ["info@thecancan.com", "(206) 652-0832", "Careers", "Gift Cards"]],
  ];
  return (
    <div style={{ background: "var(--cc-ink)", color: "var(--cc-cream)", padding: "48px 40px 30px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, paddingBottom: 34, marginBottom: 34, borderBottom: "1px solid rgba(250,243,224,.15)", flexWrap: "wrap" }}>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 26, color: "var(--cc-yellow)" }}>DON'T MISS A SHOW</div>
          <div style={{ color: "rgba(250,243,224,.7)", fontWeight: 500, fontSize: 14, marginTop: 4 }}>New productions, opening nights &amp; the occasional secret. No spam, promise.</div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <input placeholder="you@email.com" style={{ border: "none", borderRadius: "var(--radius-pill)", padding: "14px 22px", fontFamily: "var(--font-text)", fontSize: 14, fontWeight: 500, width: 240, background: "var(--cc-cream)", color: "var(--cc-ink)" }} />
          <Button color="pink" size="md" as="button" style={{ color: "var(--cc-cream)" }}>SIGN ME UP</Button>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr", gap: 30 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--cc-pink)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontSize: 16, color: "var(--cc-ink)" }}>CC</div>
            <span style={{ fontFamily: "var(--font-display)", fontSize: 22 }}>CAN CAN</span>
          </div>
          <p style={{ color: "rgba(250,243,224,.6)", fontSize: 14, lineHeight: 1.7, margin: "0 0 16px", maxWidth: 280 }}>Seattle's award-winning culinary cabaret, tucked beneath Pike Place Market since 2007.</p>
          <div style={{ display: "flex", gap: 10 }}>{["IG", "FB", "TT", "YT"].map((s) => <span key={s} style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(250,243,224,.1)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13 }}>{s}</span>)}</div>
        </div>
        {cols.map((c, i) => (
          <div key={i}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 13, letterSpacing: ".1em", color: "var(--cc-yellow)", marginBottom: 14 }}>{c[0]}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 14, color: "rgba(250,243,224,.72)" }}>{c[1].map((x, j) => <span key={j}>{x}</span>)}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 36, paddingTop: 20, borderTop: "1px solid rgba(250,243,224,.15)", fontSize: 12, color: "rgba(250,243,224,.45)", flexWrap: "wrap", gap: 10 }}>
        <span>© 2026 The Can Can. All rights reserved.</span>
        <div style={{ display: "flex", gap: 20 }}><span>Privacy</span><span>Terms</span><span>Accessibility</span></div>
      </div>
    </div>
  );
}
