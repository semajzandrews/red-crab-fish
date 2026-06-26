# Red Crab & Fish — Signature

**3 Park St, City of Orange, NJ 07050 · (973) 677-2125**
A neighborhood fish market and fry counter, ~32 years on Park Street.

---

## Concept — "The Fresh Counter at 8 AM"

A **bright, wet, appetizing fish market**. The feeling of walking up to the fresh
case first thing in the morning: daylight, crushed ice, clean white tile, the gleam
of whole fish on ice, the crab-red accent. It must read as a fish market within two
seconds, and it must feel inviting, not moody.

This is a deliberate rebuild **away from** the previous "dock-night marine"
direction (near-black teal palette + an `IceLedger` frost-melt "MELT THE ICE"
drag-reveal). That version went dark and abstract and stopped reading as a fish
market. The crab-red accent and the real photography are kept; everything else is
re-grounded in daylight, and the flagged drag/reveal signature is removed.

### Palette
- **Ice-white tile** `#f4f8f8` base + pale sea-foam panels `#dcebec` — the clean wet counter.
- **Sea-glass aqua** `#1f9fb0` / `#157482` — the fresh water accent (links, eyebrows, map tint).
- **Crab red** `#e23a23` / `#bd2912` — the one hot accent (CTAs, the ticker band, the today marker).
- **Warm sand / kraft** `#f3ead7` — a secondary panel under "The Counter," bringing back the
  warmth of the earlier well-liked direction without going dark.
- **Deep teal-ink** `#16282b` — text and the footer, never a page background.

### Type
- **Display:** Clash Display (Fontshare) — the loud, modern market headline.
- **Body:** Satoshi (Fontshare).
- **Serif accent:** Gambetta italic (Fontshare) — one or two soul words ("the *case*",
  the review quote-mark), a nod to the warm earlier direction, used sparingly.
- **Mono:** JetBrains Mono — eyebrows, status, hours, notes.

### Structure (good-website-first, distinct by art direction)
Real top nav (white over the hero, frosted-white on scroll, live open/closed status) →
photo hero with the bright caustic shimmer → crab-red catch ticker → **Catch Board**
(the signature: 8 real fish-on-ice tiles, the fresh case) → The Counter (warm sand panel,
"we clean it your way") → full-bleed Friday-fish-fry divider → Fried & Steamed plates →
Proof (4.2★ / 352 / three real Google reviews) → Visit (features + hours + keyless Google
map) → ink footer with the bysemaj.com mark.

### The one motion signature
A **bright sunlit-shallows caustic shimmer** screen-blended over the hero photo only:
white + pale-aqua daylight rippling on water, top-weighted so it pools above and fades
where the headline sits. It is the SAME WebGL technique as the old hero but inverted from
a dark marine wash to additive daylight (screen blend, transparent buffer). It is restrained,
runs at ~30fps with DPR capped at 1.5, and degrades to a clean transparent layer (the photo
already reads bright) under no-WebGL or reduced-motion. No drag, no reveal, no frost-melt.
Everything else is gentle reveal-on-scroll. RATION doctrine: one motion moment, and it is
NOT the banned drag/reveal family.

### Mobile
Built mobile-clean: every multi-column grid is `1fr` by default and only widens at a
breakpoint (no bare 12-col gaps). Fixed thumb-sized tap-to-call FAB (54px) collapses the
phone number to an icon so nothing overflows 390px. Reduced-motion safe.

---

## Arsenal Manifest

- **Primary medium:** photography — a fish market lives or dies on the fresh case; the
  business's own catch/plate photos make the category unmistakable in two seconds, which is
  the exact brief. Clientele: City of Orange skews Black/Caribbean/Latino, so the cooked-food
  hero plate (whole fried fish + sweet plantains + slaw on a banana leaf) reads soul/Caribbean-true.
- **Video considered:** yes — used: no. A crushed-ice / fry-basket-sizzle loop genuinely fits a
  fish market and was actively considered (BUILD_RULES §7). Not used this pass because (a) no
  Pexels/Unsplash/Pixabay API key is configured in this environment and direct stock-video
  download is blocked (403), so a license-clean clip can't be sourced cleanly right now; and
  (b) the brief's bar is "bright, fresh, legible instantly," which the 16 real stills already
  hit with zero performance cost. A still hero carried by the real catch board is the stronger,
  faster, more premium choice here. Revisit with a Pexels key for a hero ice/sizzle loop.
- **Media used** (all real, category-true, re-graded BRIGHT in CSS — lifted, not crushed; each
  appears once on the page):
  - photo `hero-counter.jpg` — full fresh case, the hero. Why: the whole-fish-on-ice display IS the category read.
  - photo `snapper.jpg` — red snapper on ice (catch board). Vivid pink, the showpiece fish.
  - photo `whiting.jpg` — silver whiting (catch board, "Fry it" pill). The fry-counter staple.
  - photo `blue-crab.jpg` — live blue crab (catch board). The "Crab" in the name.
  - photo `porgy.jpg` — whole porgy on marble (catch board).
  - photo `croaker.jpg` — croaker on ice (catch board).
  - photo `shrimp.jpg` — gulf shrimp on ice (catch board).
  - photo `salmon.jpg` — salmon steaks on ice (catch board).
  - photo `mackerel.jpg` — iridescent Spanish mackerel (catch board).
  - photo `fillet.jpg` — hands filleting at the counter ("Cleaned your way").
  - photo `market-counter.jpg` — stainless case of whole fish ("On crushed ice").
  - photo `ice-band.jpg` — macro of fish on crushed ice ("Wild and bright").
  - photo `fish-frying.jpg` — whole fish frying, the full-bleed Friday-fish-fry divider.
  - photo `fried-fish-plate.jpg` — whole fried fish + plantains + slaw, the cooked hero (Caribbean-true).
  - photo `fry-basket.jpg` — fried fish & fries.
  - photo `steamed-crab.jpg` — seasoned steamed crab.
- **Motion / WebGL technique:** GLSL fragment-shader caustics (full-screen triangle,
  domain-warped fbm value noise) — restyled from the old dark marine wash to **bright additive
  sunlit-shallows light** (screen blend, white + pale-aqua, top-weighted, transparent fallback).
- **Custom icons:** bespoke hand-drawn `CrabMark` + `FishMark` SVGs (single source of truth in
  `Glyphs.tsx`), recolored to the bright palette; favicon redrawn as a tile-white rounded square
  with the red crab. Redrawn original (no library default, no license needed).
- **Fontshare pairing:** Clash Display (display) + Satoshi (body) + Gambetta italic (serif accent).
- **GPU note:** the caustic shader is lightweight (1 draw call, ~30fps, DPR≤1.5) and additive over
  a photo; verify on headed Chromium before LIVE. Fallback chain: WebGL animated → reduced-motion
  static frame → no-WebGL transparent (photo carries it). No blank state possible.

---

## Verified facts (recon — preserved, not invented)
- Fish market, ~32 years, 3 Park St, City of Orange, NJ 07050. (973) 677-2125.
- Wheelchair accessible. Delivery available.
- Hours: Mon–Sat 8 AM – 7 PM, Sun 8 AM – 4:30 PM.
- Fresh: catfish, whiting, porgy, croaker, snapper, mackerel, salmon, blue crab, shrimp, lobster.
- Cleaned/scaled/filleted free at the counter. Hot side: fried fish, fried shrimp, crab sticks,
  fries, steamed crab/shrimp, fried whiting sandwich, Friday fish fry.
- Cash, card, EBT. ~4.2★, ~352 reviews. Reviews: Rush F., Kerwin K., Shaaila P. (real, kept).
- Socials: none verified, so none shown.
