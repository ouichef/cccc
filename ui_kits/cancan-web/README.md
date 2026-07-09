# Can Can — Web UI Kit

High-fidelity recreation of the Can Can marketing site, built from the approved
"4a" homepage direction. Conversion-first and photography-forward.

## Screens
- **Home** (`Home.jsx`) — the full homepage: announcement ribbon → nav → hero (video
  still + play) → Season-Pass feature → What's Playing (ticket stubs, incl. a waitlist
  stub) → gallery → trophy shelf → review cloud → CTA → footer.
- **SeasonPass** (`SeasonPass.jsx`) — dedicated pass landing/checkout: hero, three
  tiers, perks grid, social proof, CTA.
- **ShowDetail** (`ShowDetail.jsx`) — a single production (Lola): hero, description,
  and a date/price picker that cross-sells the pass.
- **Chrome** (`Chrome.jsx`) — shared `SiteNav`, `ReviewCloud`, `Footer`.

## Running it
`index.html` is a self-contained, interactive demo — open it directly. It loads React,
Babel, the design-system bundle (`_ds_bundle.js`), and defines the screens inline with a
small `useState` router so you can click between Home / Season Pass / Show Detail. The
`.jsx` files are the clean, importable source (they compose the design-system components
from `../../components/**`).

## Placeholders
All imagery is represented with the brand's diagonal-hatch wells labeled `[ … ]`. Drop
real performance photography and the trailer behind them in production. No real Can Can
logo was provided — the round "CC" monogram is a placeholder.

## Composition
Screens compose the primitives — `Button`, `Badge`, `StickerBadge`, `TicketStub`,
`SeasonPassCard`, `ReviewBubble`, `AwardRosette`, `SectionHeading`, `AnnouncementBar` —
and only add layout/section markup around them. Don't re-implement primitives here.
