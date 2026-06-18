"use client";

import { useRef } from "react";

type Catch = { name: string; img: string; note: string; tag: string };

const CATCHES: Catch[] = [
  { name: "Whiting", img: "/images/whiting.jpg", note: "Cleaned and fried to order", tag: "MKT PRICE" },
  { name: "Red Snapper", img: "/images/snapper.jpg", note: "Whole, scaled, or filleted", tag: "MKT PRICE" },
  { name: "Croaker", img: "/images/croaker.jpg", note: "The fish-fry staple", tag: "MKT PRICE" },
  { name: "Porgy", img: "/images/porgy.jpg", note: "Sweet and pan-ready", tag: "MKT PRICE" },
  { name: "Mackerel", img: "/images/mackerel.jpg", note: "Rich, straight off the ice", tag: "MKT PRICE" },
  { name: "Blue Crab", img: "/images/blue-crab.jpg", note: "Live, or steamed to order", tag: "MKT PRICE" },
  { name: "Jumbo Shrimp", img: "/images/shrimp.jpg", note: "By the pound, head-on", tag: "EBT OK" },
  { name: "Salmon", img: "/images/salmon.jpg", note: "Steaks cut while you wait", tag: "MKT PRICE" },
];

export default function IceCounter() {
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false });

  const onDown = (e: React.PointerEvent) => {
    const el = trackRef.current;
    if (!el) return;
    drag.current = { active: true, startX: e.clientX, startLeft: el.scrollLeft, moved: false };
    el.classList.add("dragging");
  };
  const onMove = (e: React.PointerEvent) => {
    const el = trackRef.current;
    if (!el || !drag.current.active) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    el.scrollLeft = drag.current.startLeft - dx;
  };
  const end = () => {
    const el = trackRef.current;
    if (!el) return;
    drag.current.active = false;
    el.classList.remove("dragging");
  };
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <div className="counter-track-wrap">
      <div
        className="counter-track"
        ref={trackRef}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={end}
        onPointerLeave={end}
        onClickCapture={onClickCapture}
      >
        {CATCHES.map((c) => (
          <article className="cat" key={c.name}>
            <div className="cat-fig">
              <img src={c.img} alt={`Fresh ${c.name} on ice at Red Crab & Fish`} draggable={false} loading="lazy" />
            </div>
            <span className="cat-tag">{c.tag}</span>
            <div className="cat-meta">
              <div className="cat-name">{c.name}</div>
              <div className="cat-note">{c.note}</div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
