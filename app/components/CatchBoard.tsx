/**
 * The Catch Board, the signature: a hand-marked sheet of butcher paper
 * taped to the wall, the way real neighborhood fish markets list the day's
 * catch. Verified fish only, prices honest ("MKT" / "ask"), no fabrication.
 */

type Row = { name: string; price: string; gold?: boolean };

const CATCH: Row[] = [
  { name: "Whiting", price: "mkt" },
  { name: "Catfish", price: "mkt" },
  { name: "Croaker", price: "mkt" },
  { name: "Porgy", price: "mkt" },
  { name: "Red Snapper", price: "mkt" },
  { name: "Blue Crab", price: "ask", gold: true },
  { name: "Jumbo Shrimp", price: "mkt" },
  { name: "Salmon", price: "mkt" },
  { name: "Lobster Tail", price: "ask", gold: true },
];

export default function CatchBoard() {
  return (
    <div className="board reveal" role="img" aria-label="Today's catch board: whiting, catfish, croaker, porgy, red snapper, blue crab, jumbo shrimp, salmon, lobster tail, all at market price">
      <span className="tape tl" aria-hidden />
      <span className="tape tr" aria-hidden />
      <div className="board-head">
        <span>Today on Ice</span>
        <small>fresh daily</small>
      </div>
      <div className="board-list">
        {CATCH.map((r) => (
          <div className="board-row" key={r.name}>
            <span className="name">{r.name}</span>
            <span className="dots" aria-hidden />
            <span className={`price${r.gold ? " gold" : ""}`}>{r.price}</span>
          </div>
        ))}
      </div>
      <span className="stamp" aria-hidden>We Take EBT</span>
    </div>
  );
}
