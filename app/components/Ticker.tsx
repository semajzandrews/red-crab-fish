const ITEMS = [
  "Whiting", "Catfish", "Croaker", "Porgy", "Red Snapper", "Tilapia",
  "Blue Crab", "Snow Crab", "Jumbo Shrimp", "Salmon", "Lobster Tail", "Scungilli",
];

function Row() {
  return (
    <span className="ticker-item" aria-hidden>
      {ITEMS.map((it) => (
        <span key={it} style={{ display: "inline-flex", alignItems: "center", gap: 22 }}>
          {it}
          <span className="ticker-dot" />
        </span>
      ))}
    </span>
  );
}

/** Today's-catch market board. CSS marquee, pauses under reduced-motion. */
export default function Ticker() {
  return (
    <div className="ticker" role="marquee" aria-label="Today's catch">
      <div className="ticker-track">
        <Row />
        <Row />
      </div>
    </div>
  );
}
