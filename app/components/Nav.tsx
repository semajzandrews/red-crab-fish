"use client";

import { useEffect, useState } from "react";
import { CrabMark, FishMark } from "./Glyphs";

const PHONE = "tel:+19736772125";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="wrap nav-row">
        <a className="brand" href="#top" aria-label="Red Crab & Fish, home">
          <span className="brand-glyphs">
            <CrabMark size={22} />
            <FishMark size={22} />
          </span>
          <span className="brand-name">
            Red Crab <span className="brand-amp">&amp;</span> Fish
          </span>
        </a>

        <div className="nav-links">
          <a className="nav-link" href="#counter">The Counter</a>
          <a className="nav-link" href="#kitchen">Fried &amp; Steamed</a>
          <a className="nav-link" href="#visit">Visit</a>
          <a className="nav-call" href={PHONE}>
            <span aria-hidden>●</span>
            <span className="call-sm">Call</span>
            <span className="call-num">(973) 677-2125</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
