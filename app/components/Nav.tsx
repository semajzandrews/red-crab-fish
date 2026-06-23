"use client";

import { useEffect, useState } from "react";
import { CrabMark } from "./Glyphs";

const PHONE = "tel:+19736772125";

/* Real hours: Mon-Sat 8:00 AM - 7:00 PM, Sun 8:00 AM - 4:30 PM.
   open[day] = [openMinutes, closeMinutes] (local). */
const OPEN: Record<number, [number, number]> = {
  0: [8 * 60, 16 * 60 + 30], // Sun
  1: [8 * 60, 19 * 60],
  2: [8 * 60, 19 * 60],
  3: [8 * 60, 19 * 60],
  4: [8 * 60, 19 * 60],
  5: [8 * 60, 19 * 60],
  6: [8 * 60, 19 * 60], // Sat
};

function fmt(min: number) {
  let h = Math.floor(min / 60);
  const m = min % 60;
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}${m ? ":" + String(m).padStart(2, "0") : ""} ${ap}`;
}

export default function Nav() {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [status, setStatus] = useState<{ open: boolean; label: string }>({
    open: true,
    label: "",
  });

  useEffect(() => {
    setMounted(true);
    const tick = () => {
      const now = new Date();
      const d = now.getDay();
      const cur = now.getHours() * 60 + now.getMinutes();
      const [o, c] = OPEN[d];
      if (cur >= o && cur < c) {
        setStatus({ open: true, label: `Open until ${fmt(c)}` });
      } else {
        const next = OPEN[(d + 1) % 7];
        setStatus({
          open: false,
          label: cur < o ? `Opens ${fmt(o)}` : `Opens ${fmt(next[0])}`,
        });
      }
    };
    tick();
    const id = window.setInterval(tick, 60000);
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearInterval(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <header
        style={{
          position: "fixed",
          insetInline: 0,
          top: 0,
          zIndex: 50,
          transition: "background .3s, backdrop-filter .3s, border-color .3s",
          background: scrolled ? "rgba(6,20,26,0.82)" : "transparent",
          backdropFilter: scrolled ? "blur(14px) saturate(1.2)" : "none",
          borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
        }}
      >
        <nav
          className="wrap"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            height: 64,
          }}
          aria-label="Primary"
        >
          {/* brand */}
          <a href="#top" style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--ice)" }} aria-label="Red Crab and Fish, home">
            <span style={{ color: "var(--red)", display: "inline-flex" }}>
              <CrabMark size={26} />
            </span>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 19,
                letterSpacing: "-0.01em",
                whiteSpace: "nowrap",
              }}
            >
              Red Crab <span style={{ color: "var(--red)" }}>&amp;</span> Fish
            </span>
          </a>

          {/* center anchors (desktop) */}
          <div
            className="nav-links"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 12.5,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              gap: 26,
            }}
          >
            <a href="#ledger" style={{ color: "var(--ice-dim)" }}>Today&apos;s Catch</a>
            <a href="#counter" style={{ color: "var(--ice-dim)" }}>The Counter</a>
            <a href="#kitchen" style={{ color: "var(--ice-dim)" }}>Fried &amp; Steamed</a>
            <a href="#visit" style={{ color: "var(--ice-dim)" }}>Visit</a>
          </div>

          {/* status + call (desktop) */}
          <div className="nav-right" style={{ alignItems: "center", gap: 14 }}>
            <span
              suppressHydrationWarning
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11.5,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--ice-dim)",
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                whiteSpace: "nowrap",
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: mounted && !status.open ? "var(--ice-faint)" : "var(--cyan)",
                  boxShadow: mounted && status.open ? "0 0 9px var(--cyan)" : "none",
                }}
              />
              {mounted ? status.label : "Open 7 days"}
            </span>
            <a className="btn btn-primary" href={PHONE} style={{ padding: "11px 20px" }}>
              Call to order
            </a>
          </div>
        </nav>
      </header>

      {/* fixed mobile tap-to-call (collapses to icon, never overflows 390px) */}
      <a
        href={PHONE}
        className="call-fab"
        aria-label="Call Red Crab and Fish to order, 973 677 2125"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z"
            fill="#fff"
          />
        </svg>
      </a>

      <style>{`
        .nav-links { display: none; }
        .nav-right { display: none; }
        @media (min-width: 920px) {
          .nav-links { display: flex; }
          .nav-right { display: flex; }
        }
        .nav-links a:hover { color: var(--cyan); }
        .call-fab {
          position: fixed;
          right: 16px;
          bottom: 16px;
          z-index: 50;
          width: 54px;
          height: 54px;
          border-radius: 50%;
          background: var(--red);
          display: grid;
          place-items: center;
          box-shadow: 0 10px 30px rgba(226,59,44,0.4), 0 2px 0 rgba(0,0,0,0.2);
          transition: transform .2s;
        }
        .call-fab:active { transform: scale(0.94); }
        @media (min-width: 920px) { .call-fab { display: none; } }
      `}</style>
    </>
  );
}
