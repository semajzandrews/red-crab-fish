"use client";

import { useState } from "react";

type Catch = {
  id: string;
  name: string;
  img: string;
  note: string;
  cut: string;
};

/* Today's catch. Species verified from the market's real selection
   (catfish, whiting, porgy, snapper, croaker, mackerel, salmon, blue crab,
   shrimp). Price is the market price, set fresh every morning by the boats,
   so we don't print a fake number. */
const CATCH: Catch[] = [
  { id: "snapper", name: "Red Snapper", img: "/images/snapper.jpg", note: "Whole, bright-eyed, off the morning ice.", cut: "Whole · scaled · butterflied" },
  { id: "whiting", name: "Whiting", img: "/images/whiting.jpg", note: "The block's fry fish. Cornmeal-ready.", cut: "Whole · headed · cleaned" },
  { id: "porgy", name: "Porgy", img: "/images/porgy.jpg", note: "Sweet and firm, good on the grill.", cut: "Whole · scaled · gutted" },
  { id: "croaker", name: "Croaker & Spot", img: "/images/croaker.jpg", note: "Laid out fresh on crushed ice all day.", cut: "Whole · cleaned to order" },
  { id: "salmon", name: "Salmon", img: "/images/salmon.jpg", note: "Cut to your thickness at the counter.", cut: "Steak · fillet · skin on or off" },
  { id: "bluecrab", name: "Blue Crab", img: "/images/blue-crab.jpg", note: "Live and lively, by the dozen.", cut: "Dozen · half · steamed to order" },
  { id: "shrimp", name: "Gulf Shrimp", img: "/images/shrimp.jpg", note: "On ice, sized small to jumbo.", cut: "Head on · peeled · deveined" },
  { id: "mackerel", name: "Spanish Mackerel", img: "/images/mackerel.jpg", note: "Rich and oily, fries up crisp.", cut: "Whole · split · cleaned" },
];

function Tile({ c }: { c: Catch }) {
  const [melted, setMelted] = useState(false);

  return (
    <button
      type="button"
      className="ice-tile"
      data-melted={melted ? "1" : "0"}
      onMouseEnter={() => setMelted(true)}
      onMouseLeave={() => setMelted(false)}
      onFocus={() => setMelted(true)}
      onBlur={() => setMelted(false)}
      onClick={() => setMelted((m) => !m)}
      aria-pressed={melted}
      aria-label={`${c.name}. ${c.note} ${c.cut}.`}
    >
      <div className="ice-photo fig">
        <img src={c.img} alt={`Fresh ${c.name} on ice at the counter`} loading="lazy" />
        <span className="frost" aria-hidden="true" />
      </div>

      <div className="ice-meta">
        <div className="ice-row">
          <span className="ice-name">{c.name}</span>
          <span className="ice-price">Market price</span>
        </div>
        <p className="ice-note">{c.note}</p>
        <p className="ice-cut">{c.cut}</p>
      </div>

      <span className="melt-hint" aria-hidden="true">
        {melted ? "Fresh" : "Melt the ice"}
      </span>

      <style>{`
        .ice-tile {
          position: relative;
          display: block;
          text-align: left;
          width: 100%;
          padding: 0;
          border: 1px solid var(--line);
          border-radius: 4px;
          background: var(--deep-2);
          overflow: hidden;
          cursor: pointer;
          transition: border-color .35s, transform .35s cubic-bezier(.16,1,.3,1);
          color: var(--ice);
        }
        .ice-tile[data-melted="1"] { border-color: var(--cyan); transform: translateY(-3px); }
        .ice-photo { aspect-ratio: 4 / 3; }
        .ice-photo img {
          transition: filter .55s ease, transform .8s cubic-bezier(.16,1,.3,1);
          filter: saturate(0.32) brightness(1.18) contrast(0.86);
          transform: scale(1.04);
        }
        .ice-tile[data-melted="1"] .ice-photo img {
          filter: saturate(1.08) brightness(1) contrast(1.04);
          transform: scale(1);
        }
        /* the frost layer that "melts" off */
        .frost {
          position: absolute; inset: 0; z-index: 2;
          pointer-events: none;
          background:
            radial-gradient(120% 70% at 30% 20%, rgba(234,246,248,0.5), transparent 55%),
            radial-gradient(90% 60% at 80% 90%, rgba(207,230,234,0.45), transparent 50%),
            linear-gradient(180deg, rgba(234,246,248,0.34), rgba(207,230,234,0.22));
          backdrop-filter: blur(1px);
          opacity: 1;
          transition: opacity .55s ease;
          mix-blend-mode: screen;
        }
        .ice-tile[data-melted="1"] .frost { opacity: 0; }
        .ice-meta { padding: 16px 16px 18px; }
        .ice-row { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
        .ice-name {
          font-family: var(--font-display); font-weight: 600;
          font-size: clamp(18px, 2.4vw, 22px); letter-spacing: -0.01em;
        }
        .ice-price {
          font-family: var(--font-mono); font-size: 10.5px; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase; color: var(--red);
          white-space: nowrap;
        }
        .ice-note { color: var(--ice-dim); font-size: 14px; margin-top: 7px; line-height: 1.45; }
        .ice-cut {
          font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em;
          text-transform: uppercase; color: var(--cyan); margin-top: 11px;
        }
        .melt-hint {
          position: absolute; top: 12px; left: 12px; z-index: 3;
          font-family: var(--font-mono); font-size: 10px; font-weight: 600;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--deep); background: rgba(234,246,248,0.86);
          padding: 5px 9px; border-radius: 2px;
          transition: opacity .4s, background .4s, color .4s;
        }
        .ice-tile[data-melted="1"] .melt-hint {
          background: var(--cyan); color: var(--deep);
        }
        @media (prefers-reduced-motion: reduce) {
          .ice-photo img { filter: saturate(1) brightness(1) contrast(1); transform: none; }
          .frost { opacity: 0; }
          .ice-tile[data-melted="1"] { transform: none; }
        }
      `}</style>
    </button>
  );
}

export default function IceLedger() {
  return (
    <div className="ice-grid">
      {CATCH.map((c) => (
        <Tile key={c.id} c={c} />
      ))}
      <style>{`
        .ice-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }
        @media (min-width: 560px) {
          .ice-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 940px) {
          .ice-grid { grid-template-columns: repeat(4, 1fr); }
        }
      `}</style>
    </div>
  );
}
