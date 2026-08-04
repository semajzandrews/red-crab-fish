"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "../lib/site";

/**
 * Call OR Text. A fish counter fields a lot of "what's fresh today" and market
 * price questions, and those are easier to send as a text than to ask over a
 * loud counter phone — a call-only button quietly loses all of them.
 *
 * Styled to the counter-slip idiom: wet-paper panel, mono ticket labels, a thin
 * tide rule between branches. Root class is `.cot`, never `.wrap`.
 */

function IconPhone({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

function IconText({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3.5 4.5h17a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9.8l-4.6 3.7a.7.7 0 0 1-1.13-.55V16.5H3.5a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function CallOrText({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const cotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!cotRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={cotRef} className={`cot ${className}`}>
      <div className="cot-slip" data-open={open} role="menu">
        <div className="cot-slip-head">Reach the counter</div>
        <a href={site.phoneHref} role="menuitem" onClick={() => setOpen(false)}>
          <IconPhone size={17} />
          <span>
            <strong>Call</strong>
            <em>{site.phone}</em>
          </span>
        </a>
        <a href={site.smsHref} role="menuitem" onClick={() => setOpen(false)}>
          <IconText size={17} />
          <span>
            <strong>Text</strong>
            <em>Ask what&apos;s fresh, or send an order</em>
          </span>
        </a>
      </div>

      <button
        type="button"
        className="call-fab"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Call or text Red Crab and Fish at ${site.phone}`}
        onClick={() => setOpen((v) => !v)}
      >
        <IconPhone size={22} />
      </button>

      <style jsx>{`
        .cot {
          position: relative;
          display: inline-flex;
        }
        .cot-slip {
          position: absolute;
          bottom: calc(100% + 10px);
          right: 0;
          z-index: 90;
          width: 258px;
          max-width: calc(100vw - 2rem);
          background: #f4efe4;
          border: 1px solid rgba(20, 40, 52, 0.22);
          border-radius: 3px;
          box-shadow: 0 18px 42px rgba(6, 22, 32, 0.42);
          opacity: 0;
          transform: translateY(6px);
          pointer-events: none;
          transition: opacity 0.22s ease, transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .cot-slip[data-open="true"] {
          opacity: 1;
          transform: none;
          pointer-events: auto;
        }
        .cot-slip-head {
          padding: 0.55rem 0.85rem;
          border-bottom: 1px dashed rgba(20, 40, 52, 0.28);
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(20, 40, 52, 0.6);
        }
        .cot-slip a {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          padding: 0.8rem 0.85rem;
          text-decoration: none;
          color: #142834;
          border-bottom: 1px dashed rgba(20, 40, 52, 0.16);
          transition: background 0.2s ease;
        }
        .cot-slip a:last-child {
          border-bottom: none;
        }
        .cot-slip a:hover,
        .cot-slip a:focus-visible {
          background: rgba(20, 40, 52, 0.07);
        }
        .cot-slip :global(svg) {
          margin-top: 2px;
          flex: none;
          color: #b8402f;
        }
        .cot-slip strong {
          display: block;
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }
        .cot-slip em {
          display: block;
          font-style: normal;
          font-size: 12.5px;
          line-height: 1.4;
          margin-top: 2px;
          color: rgba(20, 40, 52, 0.68);
        }
      `}</style>
    </div>
  );
}
