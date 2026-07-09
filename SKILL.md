---
name: cancan-design
description: Use this skill to generate well-branded interfaces and assets for The Can Can (Seattle's culinary cabaret), either for production or throwaway prototypes/mocks. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping in the brand's playful, poster-forward, conversion-first style.
user-invocable: true
---

Read the `readme.md` file within this skill first — it holds the full design guide
(content fundamentals, visual foundations, iconography). Then explore the other files:

- `styles.css` + `tokens/` — the CSS custom properties and webfonts. Link `styles.css`.
- `components/` — reusable React primitives (Button, Badge, StickerBadge, TicketStub,
  SeasonPassCard, ReviewBubble, AwardRosette, SectionHeading, AnnouncementBar). Each has
  a `.prompt.md` with usage.
- `guidelines/` — foundation specimen cards (colors, type, spacing, brand motifs).
- `ui_kits/cancan-web/` — full site recreation (Home, Season Pass, Show Detail).

If creating visual artifacts (slides, mocks, throwaway prototypes), copy assets out and
produce static HTML for the user to view, styling with the tokens and composing the
components. If working on production code, copy assets and follow the rules here to
design as an expert in the brand.

Core brand rules to always honor:
- Two fonts only: **Anton** (display, uppercase, tight, poster shadow) + **Space
  Grotesk** (everything else).
- Six colors: ink `#1a1633` + cream `#faf3e0` grounds; pink `#ff3d81`, teal `#00d6b8`,
  yellow `#ffd23f` accents. **Color-block whole sections**, one dominant hue each.
- Playful but disciplined: small tilts on stickers/bubbles/rosettes, big offset circles,
  ticket-stub perforations, the ★ as the one recurring ornament. No emoji.
- Conversion-first: repeat ticket + Season-Pass CTAs; keep buttons ≥44px.

If the user invokes this skill without other guidance, ask what they want to build,
ask a few questions, and act as an expert Can Can brand designer who outputs HTML
artifacts or production code as needed.
