The Season-Pass purchase card — the priority conversion unit. Ink card, price tiers, one highlighted. Place on the pink Season-Pass feature block.

```jsx
<SeasonPassCard
  tiers={[
    { name: "SOLO", detail: "1 seat, every show", price: "$199" },
    { name: "DUO", detail: "2 seats, date-night ready", price: "$349", highlight: true, tag: "MOST POPULAR" },
  ]}
  ctaLabel="Get the Pass" footnote="Pays for itself in 3 shows" />
```

Keep to 2–3 tiers. Highlight the one you want chosen with `highlight` + a `tag`.
