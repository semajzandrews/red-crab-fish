"use client";

import { useEffect, useState } from "react";
import { CrabMark } from "./Glyphs";
import { OPEN, fmtTime as fmt, openSlip } from "../lib/counter";

const PHONE = "tel:+19736772125";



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

  // text color flips: white over the hero photo, ink once the white bar drops in
  const fg = scrolled ? "var(--ink)" : "#fff";
  const fgDim = scrolled ? "var(--ink-2)" : "rgba(255,255,255,0.92)";
  // crisp the white type over the bright/smoky hero; drop it once the white bar lands
  const fgShadow = scrolled ? "none" : "0 1px 12px rgba(8,18,20,0.55)";

  return (
    <>
      <header
        style={{
          position: "fixed",
          insetInline: 0,
          top: 0,
          zIndex: 50,
          transition: "background .3s, backdrop-filter .3s, border-color .3s, box-shadow .3s",
          background: scrolled ? "rgba(255,255,255,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(14px) saturate(1.2)" : "none",
          borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
          boxShadow: scrolled ? "0 6px 24px rgba(22,40,43,0.07)" : "none",
        }}
      >
        {/* pronounced top scrim: a soft on-palette banner so the white nav reads
            cleanly over the bright, smoky hero — fades out once the white bar lands */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            insetInline: 0,
            top: 0,
            height: 138,
            pointerEvents: "none",
            background:
              "linear-gradient(180deg, rgba(11,23,25,0.70) 0%, rgba(11,23,25,0.42) 46%, rgba(11,23,25,0.12) 78%, rgba(11,23,25,0) 100%)",
            opacity: scrolled ? 0 : 1,
            transition: "opacity .3s",
          }}
        />
        <nav
          className="wrap"
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            height: 66,
          }}
          aria-label="Primary"
        >
          {/* brand */}
          <a
            href="#top"
            style={{ display: "flex", alignItems: "center", gap: 10, color: fg, textShadow: fgShadow, transition: "color .3s, text-shadow .3s" }}
            aria-label="Red Crab and Fish, home"
          >
            <span style={{ color: "var(--red)", display: "inline-flex" }}>
              <CrabMark size={26} />
            </span>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 19,
                letterSpacing: "-0.015em",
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
              color: fgDim,
              textShadow: fgShadow,
              transition: "color .3s, text-shadow .3s",
            }}
          >
            <a href="#catch" className="nav-a">Today&apos;s Catch</a>
            <a href="#counter" className="nav-a">The Counter</a>
            <a href="#kitchen" className="nav-a">Fried &amp; Steamed</a>
            <a href="#visit" className="nav-a">Visit</a>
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
                color: fgDim,
                textShadow: fgShadow,
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                whiteSpace: "nowrap",
                transition: "color .3s, text-shadow .3s",
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: mounted && !status.open ? "var(--ink-3)" : "#34c759",
                  boxShadow: mounted && status.open ? "0 0 9px rgba(52,199,89,0.8)" : "none",
                }}
              />
              {mounted ? status.label : "Open 7 days"}
            </span>
            <a className="nav-a" href={PHONE} style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, letterSpacing: "0.08em", color: fgDim, textShadow: fgShadow, whiteSpace: "nowrap" }}>
              Call (973) 677-2125
            </a>
            <button
              type="button"
              className="btn btn-primary"
              style={{ padding: "11px 20px" }}
              onClick={openSlip}
            >
              Order pickup
            </button>
          </div>
        </nav>
      </header>

      {/* fixed mobile bar: ordering first, the phone beside it as its own action */}
      <div className="thumb-bar">
        <button type="button" className="order-fab" onClick={openSlip}>
          Order pickup
        </button>
      <a
        href={PHONE}
        className="call-fab"
        aria-label="Call Red Crab and Fish, 973 677 2125"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z"
            fill="#fff"
          />
        </svg>
      </a>
      </div>

      <style>{`
        .nav-links { display: none; }
        .nav-right { display: none; }
        @media (min-width: 920px) {
          .nav-links { display: flex; }
          .nav-right { display: flex; }
        }
        .nav-a { color: inherit; transition: color .2s; }
        .nav-a:hover { color: var(--red); }
        .thumb-bar {
          position: fixed;
          right: 16px;
          left: 16px;
          bottom: 16px;
          z-index: 50;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .order-fab {
          flex: 1;
          height: 54px;
          border: 0;
          border-radius: 999px;
          cursor: pointer;
          background: var(--red);
          color: #fff;
          font-family: var(--font-mono);
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          box-shadow: 0 10px 30px rgba(226,58,35,0.42);
        }
        .order-fab:active { transform: scale(0.97); }
        .call-fab {
          flex: none;
          width: 54px;
          height: 54px;
          border-radius: 50%;
          background: var(--ink);
          display: grid;
          place-items: center;
          box-shadow: 0 10px 30px rgba(22,40,43,0.34);
          transition: transform .2s;
        }
        .call-fab:active { transform: scale(0.94); }
        @media (min-width: 920px) { .thumb-bar { display: none; } }
        body.slip-open .thumb-bar { display: none; }
      `}</style>
    </>
  );
}
