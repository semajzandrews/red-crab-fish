# Red Crab & Fish — Signature & Build Notes

Teardown rebuild (06-23-2026). The prior pass was red-flagged. This is a fully
fresh concept built from scratch, deliberately opposite the old build's material
world (which was warm kraft-paper / cream + crab-red, Gambetta serif, a
hand-marked "Catch Board").

## Concept / art direction
"Today's Catch, On Ice." Deep dock-night marine (near-black teal-ink) and
ice-white, with ONE hot crab-red accent and a cold ice-cyan secondary. The page
reads wet, cold and vivid, like the fresh counter at 8 AM. Photography-led, with
a live water-caustic light treatment over the hero and a frost-melt interaction
as the signature. Type is Clash Display (condensed editorial display) over
Satoshi body, JetBrains Mono for tags, a pairing the old build did not use.

## Signature moment
THE ICE LEDGER. Today's catch is laid out as a grid of frosted tiles. Each fish
photo rests cold, desaturated and frosted (a "MELT THE ICE" badge). Hover, focus
or tap and the frost melts off, the photo warms to full saturation, and the
species name, "market price" line and cut options resolve. It encodes the brand
truth: you point at the fish on the ice, we clean it your way. Touch-toggle,
keyboard-accessible, reduced-motion safe (frost removed, no transform).

## Deep-thought asset decision (BUILD_RULES §11)
- Primary medium: real photography + a WebGL caustic light treatment over the
  hero. Category (a fish market earns the wet, on-ice, light-through-water
  register) + clientele (City of Orange skews Black, Caribbean, Latino, so the
  cooked food carries that read: whole fried fish on a banana leaf with
  plantains and slaw, steamed blue crab, the fry basket).
- Video considered: YES. Used: NO. A fry-pan clip would fit, but a strong real
  still set plus the live caustic shader is the more performant, more cohesive
  swing here. The page already moves (caustics, ticker, frost-melt). A bolted-on
  hero video would have added weight without earning it.

## Arsenal Manifest
- Primary medium: photography + shader/WebGL — fish market, on-ice register, real
  community-true cooked plates.
- Video considered: yes — used: no — a great still set plus the live caustic
  read truer and lighter than a bolted-on clip.
- Media used (each appears once, no repeats, cold marine grade unifies the set):
  - photo hero-counter.jpg — warm-lit market counter packed with whole fish — the
    market itself, hero only.
  - photo snapper / whiting / porgy / croaker / salmon / blue-crab / shrimp /
    mackerel .jpg — the Ice Ledger species tiles, real on-ice catch.
  - photo fillet.jpg — hands filleting at the counter — the "we clean it"
    instrument.
  - photo market-counter.jpg, ice-band.jpg — the on-ice counter cards.
  - photo fish-frying.jpg — full-bleed "Friday means fish fry" divider.
  - photo fried-fish-plate.jpg — whole fried fish, plantains, slaw on banana leaf
    (Caribbean community-true), kitchen feature.
  - photo fry-basket.jpg — fried fish and fries.
  - photo steamed-crab.jpg — seasoned steamed blue crab.
- Motion / WebGL technique: domain-warped fbm caustic fragment shader
  (full-screen triangle, DPR capped 1.5, throttled ~30fps, static-gradient
  fallback, reduced-motion single frame), restyled to deep-marine + ice-cyan with
  one crab-red glint. Plus the bespoke frost-melt CSS reveal on the ledger and a
  Lenis smooth-scroll. Restyled, not a library default.
- Custom icons: hand-drawn crab + fish SVG marks (Glyphs.tsx), single source of
  truth, currentColor-driven (crab red / ice cyan). No icon library used.
- Fontshare pairing: Clash Display (display) + Satoshi (body), JetBrains Mono
  (tags/labels). Not the old build's Gambetta + Supreme.
- GPU-verified: caustic verified rendering headless (SwiftShader) with no console
  errors; it sits in soft-light over the hero photo so the photo + cold grade
  carry the hero even if a GPU renders the shader differently. Full fallback chain
  (WebGL fail -> static marine gradient; reduced-motion -> single static frame).
  Recommend a final eyeball on a real GPU at review.

## Verified recon (facts only)
- Red Crab & Fish, 3 Park St, City of Orange, NJ 07050. (Corrected from the old
  build's "1 Park St".)
- Phone (973) 677-2125. In business ~32 years. Wheelchair accessible. Delivery.
- Hours: Mon-Sat 8 AM - 7 PM, Sun 8 AM - 4:30 PM. (Corrected from old build.)
- Catch: catfish, whiting, porgy, croaker, snapper, mackerel, salmon, blue crab,
  shrimp, lobster. Cleaned / scaled / filleted free at the counter. Deep-fried
  fish, fried shrimp, crab sticks, fries, steamed crab/shrimp, the fried whiting
  sandwich.
- Payments: cash, card, EBT. Rating signal ~4.2 stars, ~352 reviews.
- Three review quotes are real (Rush F., Kerwin K., Shaaila P.), punctuation
  cleaned, no em/en dashes.

## Upsell notes (for the door-to-door sale, not on the site)
No ordering platform of its own (a separate "Red Crab Juicy Seafood" chain on
Grubhub is a different business, not this market). Gaps: online catch list /
call-ahead ordering, a real Google Business photo set (swap stock for owner
photos), a simple "market price today" board the owner can update, review
generation. No verified social handle found, so none shown.

## Hard gates
- Mobile-first, zero horizontal overflow 320-414px (scrollWidth == clientWidth at
  every width, verified). Mobile 390 scrollWidth = 390.
- suppressHydrationWarning on root <html lang="en">.
- Imagery community-true (Caribbean/Latino/Black: banana-leaf fried fish, steamed
  blue crab, real on-ice catch).
- Arsenal fired: real photography, WebGL caustic, frost-melt motion, custom SVG
  marks, Fontshare type.
- Footer "Built by bysemaj.com" -> https://bysemaj.com.
- No em/en dashes anywhere. Zero console/page errors. Production build clean,
  108 kB First Load JS, fully static.
