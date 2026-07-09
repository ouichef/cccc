A tilted speech-bubble testimonial with a rotated tail. Scatter several at varied colors, sizes and tilts inside a centered `flex-wrap` container to build the signature "review cloud".

```jsx
<div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",alignItems:"center",gap:18}}>
  <ReviewBubble tone="pink" source="Google Review" tilt={-2}>"Best show I have ever been to."</ReviewBubble>
  <ReviewBubble tone="yellow" size="lg" tilt={-1} source="Yelp">"Wild, glamorous, unforgettable."</ReviewBubble>
  <ReviewBubble tone="ink" size="sm" tail="right" tilt={2}>"Ten out of ten."</ReviewBubble>
</div>
```

Vary `tone`, `size`, `tilt`, and `tail` so no two adjacent bubbles match. Star rating row is built in.
