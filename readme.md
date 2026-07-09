# Can Can — Design System

A playful, poster-forward design system for **The Can Can**, Seattle's award-winning
culinary cabaret in Pike Place Market (est. 2007). The brand sells a night out —
dinner + world-class burlesque/cabaret — so the system is **conversion-first** and
**photography-forward**, wrapped in loud, joyful, circus-poster energy.

This system was derived from the approved homepage direction **"4a"** in
`Can Can Redesign.dc.html` (the exploration canvas). Where this readme and the tokens
disagree with anything else, the tokens win.

> **Source note:** There is no official Can Can brand kit or codebase attached. This
> system is an original redesign, not a recreation of the live cancanseattle.com site.
> No real Can Can logo was provided — see ICONOGRAPHY. Fonts are Google Fonts (see below).

---

## CONTENT FUNDAMENTALS

**Voice:** confident, cheeky, a little rowdy — a carnival barker who also happens to
run a great kitchen. Short, punchy, active. Never corporate, never precious.

- **Casing:** Display headlines and buttons are **ALL CAPS** (Anton). Body copy is
  sentence case. Eyebrows/labels are uppercase with wide tracking.
- **Person:** Speaks to "you" and invites ("Come see for yourself", "Join us after
  dark"). Uses "we" for the house ("We've got a trophy shelf").
- **Punchy imperatives** drive every CTA: *Buy Tickets, Get the Pass, Join Waitlist,
  Grab Tickets, Claim Your Seats, Sign Me Up.*
- **Playful self-awareness:** award section is titled *"No big deal, but… we've got a
  trophy shelf."* Reviews framed as *"Don't take our word for it."*
- **Numbers as bragging rights:** "2,000+ five-star reviews", "Best of the PNW ×3",
  "Pays for itself in 3 shows". Concrete, never vague.
- **Emoji:** none. The **★ star glyph** is the one recurring typographic ornament
  (used in eyebrows, ratings, marquees). Arrows `→` end CTAs.
- **Ticket language:** show cards borrow ticket-stub vocabulary — "ADMIT ONE",
  "THU–SUN", "LATE NIGHT", "NOT YET ON SALE".

---

## VISUAL FOUNDATIONS

**The big idea:** a vintage show poster crossed with a modern ticket. Bold flat color
blocks, condensed poster type, ticket-stub perforations, and prize rosettes.

- **Color:** four loud hues over two neutrals. Ink `#1a1633` (deep purple-navy) and
  warm cream `#faf3e0` are the ground; hot pink `#ff3d81`, electric teal `#00d6b8`,
  and marquee yellow `#ffd23f` are the accents. **Whole sections are color-blocked** —
  a teal gallery band, a pink Season-Pass block, an ink CTA — rather than accent trim.
  Aim for 1 dominant color per section, cream or ink as the rest.
- **Type:** two families only. **Anton** for all display (condensed, uppercase, tight
  leading ~0.86, hard poster shadow in pink or ink). **Space Grotesk** for everything
  else (body 400–600, meta/labels in a mono-ish tracked uppercase).
- **Backgrounds:** flat color fields + **diagonal hatch** (`repeating-linear-gradient`
  at 45°) standing in for photography wells. Real imagery is full-bleed with a
  bottom-up ink gradient scrim for text legibility. No photographic gradients as decoration.
- **Shape & radius:** generous. Pills for buttons/chips (`44px`), rounded cards
  (`14px`), rounded feature blocks (`18px`), rounded review bubbles (`20px`). The one
  square motif: **dashed ticket perforation** dividing a stub's art from its info.
- **Decorative circles:** large offset solid circles (pink/teal/yellow) bleed off the
  edges of feature blocks and CTAs for a confetti/spotlight feel.
- **Rotation:** small tilts (`±1.5–4°`) on stickers, eyebrow pills, award rosettes,
  and review bubbles keep things hand-pinned and lively. Layout blocks stay straight.
- **Cards:** show cards are ink-colored, radius 14, no border, split into a photo panel
  + a perforated info stub. The Season-Pass card lifts on a heavy soft shadow
  (`0 20px 50px rgba(26,22,51,.4)`). Review bubbles have a little rotated square tail.
- **Borders:** rare. Used as a 2px dashed accent (Season-Pass nudge) or a 2px solid
  ink outline on the odd light bubble. Otherwise color-block edges do the work.
- **Shadows:** hard offset **text shadows** (no blur) for poster type; soft **drop
  shadows** only on floating elements (pass card, play button). Rosettes use a flat
  color **ring** (`box-shadow: 0 0 0 6px tint`).
- **Motion:** minimal and springy — hover lifts/darkens, a slight overshoot ease
  (`cubic-bezier(.34,1.56,.64,1)`). Marquee ribbons scroll horizontally. No fades-in-on-scroll required.
- **Hover:** buttons darken/lift slightly; links gain/keep an underline. **Press:**
  subtle shrink. Keep hit targets ≥ 44px.
- **Imagery vibe:** warm, saturated, in-the-moment performance photography — feathers,
  sequins, stage light. Never cool or corporate stock.
- **Layout:** 1200px content frame, `40px` side padding, sections stacked full-width
  with alternating color grounds for rhythm. Ticket CTAs repeat top (ribbon), nav,
  hero, mid-page, and footer.

---

## ICONOGRAPHY

- **No icon library.** The brand leans on **typography and glyphs**, not UI icons.
- The **★ (U+2605) star** is the signature ornament: rating rows, eyebrow bookends,
  marquee separators. Filled, in yellow on dark or ink on color.
- **Arrows** (`→` / `&rarr;`) terminate CTAs and "see more" links.
- **Checkmarks** (`✓` / `&#10003;`) mark Season-Pass benefit lists, in teal.
- A round **CC monogram** badge stands in for a logo (see below).
- **Social** handles are shown as 2-letter text chips (IG/FB/TT/YT), not brand icons —
  swap for real glyphs if a licensed set is available.
- If you need a UI icon set, use **Lucide** (CDN) at ~2px stroke to match the friendly
  weight, and flag the addition. None is used in the base system.

### Logo
No official Can Can wordmark/logo was provided. The system uses a **round "CC" monogram
badge** (pink circle, Anton "CC", ink text) and the wordmark set in Anton as
placeholders. **Do not** treat these as the real brand mark — replace with official
artwork when available.

---

## FONTS — substitution flag
- **Anton** and **Space Grotesk** are loaded from **Google Fonts** (`tokens/fonts.css`).
  These are the intended families for this redesign (no client font files exist yet).
  If the brand adopts licensed fonts later, drop the binaries in `assets/fonts/` and
  replace the `@import` with local `@font-face` rules.

---

## INDEX / MANIFEST
Root:
- `styles.css` — global entry (import this). `@import`s all token files.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css`.
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Brand).
- `components/` — reusable primitives (see below).
- `ui_kits/cancan-web/` — full homepage + Season Pass + Show Detail screens.
- `SKILL.md` — portable skill wrapper.
- `Can Can Redesign.dc.html` — the original exploration canvas (all directions 1a–4a).

Components (`components/`):
- `buttons/Button` — pill CTA in every brand color + sizes/states.
- `badges/Badge` — eyebrow / category pill (rounded).
- `badges/StickerBadge` — rotated sticker call-out ("WATCH A TASTE").
- `shows/TicketStub` — show card with photo panel + perforated info stub; ticket & waitlist modes.
- `pass/SeasonPassCard` — tiered Season-Pass card.
- `social-proof/ReviewBubble` — tilted speech-bubble testimonial.
- `social-proof/AwardRosette` — prize-ribbon award badge.
- `layout/SectionHeading` — eyebrow + Anton heading block.
- `layout/AnnouncementBar` — top ribbon promo strip.

UI kits (`ui_kits/`):
- `cancan-web/` — the marketing site: `Home`, `SeasonPass`, `ShowDetail`.
