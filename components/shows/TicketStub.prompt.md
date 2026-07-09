The flagship show card — a full-bleed production photo joined by a dashed perforation to a ticket-stub info panel. Use in the "What's Playing" list.

```jsx
<TicketStub
  title="SPECTACULAR" badge="Matinee" badgeTone="pink"
  meta="ADMIT ONE · THU–SUN" hatch="pink"
  blurb="The greatest-hits revue. Your gateway to cabaret."
  photoLabel="[ Spectacular still ]" ctaLabel="Tickets" />

<TicketStub
  title="ZOMBIE CHEERLEADERS FROM HELL" mode="waitlist"
  badge="Up Next · October" badgeTone="yellow" hatch="yellow"
  sticker="SELLING FAST" meta="JOIN THE LINE · NOT YET ON SALE"
  blurb="A cult-favorite Halloween spectacle." />
```

`mode="waitlist"` recolors the CTA/meta to yellow and defaults the button to "Join Waitlist". Photo panel uses a hatch placeholder; drop a real `<img>` behind it in production.
