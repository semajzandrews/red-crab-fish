"use client";

/**
 * Red Crab & Fish, order for pickup, straight from the counter.
 *
 * SPINE: pick -> slip -> pickup -> confirm.
 *
 * THE ORGANIZING IDEA: THE SCALE.
 * A fish market does not sell you a menu item at a menu price. You point at
 * something on the ice, the counter puts it on the scale, and the scale decides
 * what you pay. Then it asks the two questions it always asks: how do you want
 * it cleaned, and are you taking it raw or should the kitchen cook it.
 *
 * So the flow is not a cart. It is the shop's own wet slip, written by weight.
 * Every fish you pick goes to a scale station with a half pound notch rail, the
 * cutting choices this counter actually offers, and fry or steam. It lands on
 * the slip in the counter's shorthand, "2 lb Whiting · scaled and gutted ·
 * fried". Nothing is ever totalled on screen, because everything in this case
 * is market price and the number does not exist until the fish is weighed. The
 * slip says so out loud instead of inventing a figure.
 *
 * NOT the six neighbours: not a side drawer, not a bottom sheet, not an image
 * grid, not a full screen ledger, not a top drop panel, not an inline call
 * sheet. This is a narrow portrait slip on a spike, and the configurator is a
 * scale rather than a heat ladder, a daypart dial or a pie face.
 *
 * PRICES: the build publishes none, and this shop is market price by the pound,
 * so none are shown and none are computed. Pay at the counter, cash, card or
 * EBT, which is what the site already says.
 *
 * Static export. Nothing is charged, nothing is sent anywhere.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CASE,
  CUTS,
  COOK_LABEL,
  COOK_SHORT,
  HOT,
  ORDER_EVENT,
  type CaseItem,
  type Cook,
  type Sold,
  amountLabel,
  formatPhone,
  isPhoneComplete,
  localKey,
  maxFor,
  pickupDays,
  prettyDay,
  slotsFor,
  startFor,
  stepFor,
} from "../lib/counter";

const PHONE = "tel:+19736772125";
const PHONE_LABEL = "(973) 677-2125";

type Line = {
  key: string;
  name: string;
  sold: Sold;
  amount: number;
  cut: string | null;
  cook: Cook;
};

type Stage = "pick" | "who" | "done";

let seq = 0;

export default function CounterSlip() {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<Stage>("pick");
  const [station, setStation] = useState<CaseItem | null>(null);
  const [lines, setLines] = useState<Line[]>([]);

  // scale station state
  const [amount, setAmount] = useState(1);
  const [cut, setCut] = useState<string | null>(null);
  const [cook, setCook] = useState<Cook>("raw");

  // pickup
  const [dayKey, setDayKey] = useState("");
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");

  const [mounted, setMounted] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const days = useMemo(() => (mounted ? pickupDays(5) : []), [mounted]);
  const slots = useMemo(() => (mounted && dayKey ? slotsFor(dayKey) : []), [mounted, dayKey]);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener(ORDER_EVENT, on);
    return () => window.removeEventListener(ORDER_EVENT, on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (station) setStation(null);
        else setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // the mobile thumb bar must not float over the slip
    document.body.classList.add("slip-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      document.body.classList.remove("slip-open");
    };
  }, [open, station]);

  // first open lands on today, or the first day that still has a window left
  useEffect(() => {
    if (!mounted || dayKey || days.length === 0) return;
    const first = days.find((d) => slotsFor(d.key).length > 0) || days[0];
    setDayKey(first.key);
  }, [mounted, dayKey, days]);

  function goToStation(item: CaseItem) {
    setStation(item);
    setAmount(startFor(item.sold));
    setCut(item.cuts ? "scaled-gutted" : null);
    setCook("raw");
    cardRef.current?.scrollTo({ top: 0 });
  }

  function writeIt() {
    if (!station) return;
    const label = station.cuts ? CUTS.find((c) => c.id === cut)?.label ?? null : null;
    setLines((l) => [
      ...l,
      {
        key: `l${seq++}`,
        name: station.name,
        sold: station.sold,
        amount,
        cut: label,
        cook,
      },
    ]);
    setStation(null);
  }

  function addHot(id: string, itemName: string) {
    setLines((l) => {
      const found = l.find((x) => x.key.startsWith("hot-" + id));
      if (found) return l.map((x) => (x === found ? { ...x, amount: x.amount + 1 } : x));
      return [
        ...l,
        { key: `hot-${id}-${seq++}`, name: itemName, sold: "each" as Sold, amount: 1, cut: null, cook: "raw" as Cook },
      ];
    });
  }

  function bump(key: string, dir: 1 | -1) {
    setLines((l) =>
      l.flatMap((x) => {
        if (x.key !== key) return [x];
        const step = stepFor(x.sold);
        const next = Math.round((x.amount + dir * step) * 2) / 2;
        if (next <= 0) return [];
        if (next > maxFor(x.sold)) return [x];
        return [{ ...x, amount: next }];
      })
    );
  }

  function reset() {
    setLines([]);
    setStation(null);
    setStage("pick");
    setSlot("");
    setName("");
    setPhone("");
    setNote("");
  }

  const canSubmit =
    lines.length > 0 && !!dayKey && !!slot && name.trim().length > 0 && isPhoneComplete(phone);

  const hotOnly = lines.length > 0 && lines.every((l) => l.sold === "each");

  return (
    <>
      {open && (
        <div className="slip-scrim" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div
            className="slip-card"
            role="dialog"
            aria-modal="true"
            aria-label="Write a counter slip for pickup"
            ref={cardRef}
          >
            {/* the tape and the spike at the top of the slip */}
            <div className="slip-spike" aria-hidden="true" />

            <header className="slip-head">
              <div>
                <span className="tag">Counter slip</span>
                <h2 className="slip-title">
                  {stage === "done"
                    ? "On the spike."
                    : station
                    ? station.name
                    : stage === "who"
                    ? "Who is picking up?"
                    : "Point at the ice."}
                </h2>
              </div>
              <button className="slip-x" onClick={() => setOpen(false)} aria-label="Close the slip">
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M2 2 14 14M14 2 2 14" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </button>
            </header>

            <div className="slip-body">
              {/* ---------- THE SCALE STATION ---------- */}
              {stage === "pick" && station && (
                <>
                  <button className="slip-back" onClick={() => setStation(null)}>
                    ← Back to the case
                  </button>

                  <p className="slip-say">
                    {station.sold === "lb"
                      ? "How much do you want on the scale?"
                      : station.sold === "dozen"
                      ? "How many dozen?"
                      : "How many?"}
                  </p>

                  <div className="scale">
                    <button
                      className="scale-btn"
                      onClick={() => setAmount((a) => Math.max(stepFor(station.sold), Math.round((a - stepFor(station.sold)) * 2) / 2))}
                      aria-label="Less"
                    >
                      −
                    </button>
                    <div className="scale-face">
                      <span className="scale-read">{amountLabel(amount, station.sold)}</span>
                      <span className="scale-unit">
                        {station.sold === "lb" ? "on the scale" : station.sold === "dozen" ? "by the dozen" : "by the piece"}
                      </span>
                    </div>
                    <button
                      className="scale-btn"
                      onClick={() => setAmount((a) => Math.min(maxFor(station.sold), Math.round((a + stepFor(station.sold)) * 2) / 2))}
                      aria-label="More"
                    >
                      +
                    </button>
                  </div>

                  {/* the notch rail, half pound marks you can tap straight to */}
                  <div className="rail" role="group" aria-label="Set the amount">
                    {Array.from(
                      { length: Math.round(maxFor(station.sold) / stepFor(station.sold)) },
                      (_, i) => Math.round((i + 1) * stepFor(station.sold) * 2) / 2
                    ).map((v) => (
                      <button
                        key={v}
                        className={`notch${v <= amount ? " on" : ""}${v % 1 === 0 ? " full" : ""}`}
                        onClick={() => setAmount(v)}
                        aria-label={`${amountLabel(v, station.sold)}`}
                        aria-pressed={v === amount}
                      />
                    ))}
                  </div>

                  {station.cuts && (
                    <>
                      <p className="slip-say">How do you want it cleaned? No charge, either way.</p>
                      <div className="chips">
                        {CUTS.map((c) => (
                          <button
                            key={c.id}
                            className={`chip${cut === c.id ? " on" : ""}`}
                            onClick={() => setCut(c.id)}
                            aria-pressed={cut === c.id}
                          >
                            {c.label}
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  <p className="slip-say">Taking it home, or should the kitchen cook it?</p>
                  <div className="chips">
                    {station.cook.map((k) => (
                      <button
                        key={k}
                        className={`chip${cook === k ? " on" : ""}`}
                        onClick={() => setCook(k)}
                        aria-pressed={cook === k}
                      >
                        {COOK_LABEL[k]}
                      </button>
                    ))}
                  </div>

                  <button className="slip-go" onClick={writeIt}>
                    Write it on the slip
                  </button>
                </>
              )}

              {/* ---------- THE CASE ---------- */}
              {stage === "pick" && !station && (
                <>
                  <p className="slip-say">
                    Everything in the case is market price by the pound. Pick it, say how you want it
                    cut, and the scale settles up at the counter.
                  </p>

                  <span className="slip-label">On the ice</span>
                  <ul className="case-list">
                    {CASE.map((c) => (
                      <li key={c.id}>
                        <button className="case-row" onClick={() => goToStation(c)}>
                          <span className="case-name">{c.name}</span>
                          <span className="case-sold">
                            {c.sold === "lb" ? "per lb" : c.sold === "dozen" ? "per dozen" : "each"}
                          </span>
                          <span className="case-arrow" aria-hidden="true">
                            →
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <p className="slip-fine">
                    Whatever came in fresh that morning is on the ice too. Ask at the counter.
                  </p>

                  <span className="slip-label">From the fry counter</span>
                  <ul className="case-list">
                    {HOT.map((h) => (
                      <li key={h.id}>
                        <button className="case-row" onClick={() => addHot(h.id, h.name)}>
                          <span className="case-name">
                            {h.name}
                            <em className="case-note">{h.note}</em>
                          </span>
                          <span className="case-arrow" aria-hidden="true">
                            +
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {/* ---------- PICKUP ---------- */}
              {stage === "who" && (
                <>
                  <span className="slip-label">Pick it up</span>
                  <div className="chips">
                    {days.map((d) => (
                      <button
                        key={d.key}
                        className={`chip${dayKey === d.key ? " on" : ""}`}
                        onClick={() => {
                          setDayKey(d.key);
                          setSlot("");
                        }}
                        aria-pressed={dayKey === d.key}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>

                  <div className="slots">
                    {slots.length === 0 ? (
                      <p className="slip-fine">
                        The counter is closed for the rest of that day. Pick another one.
                      </p>
                    ) : (
                      slots.map((s) => (
                        <button
                          key={s}
                          className={`slot${slot === s ? " on" : ""}`}
                          onClick={() => setSlot(s)}
                          aria-pressed={slot === s}
                        >
                          {s}
                        </button>
                      ))
                    )}
                  </div>

                  <span className="slip-label">Name on the slip</span>
                  <input
                    className="slip-in"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="First name is enough"
                    aria-label="Name"
                  />
                  <span className="slip-label">Phone</span>
                  <input
                    className="slip-in"
                    value={phone}
                    inputMode="tel"
                    maxLength={14}
                    onChange={(e) => setPhone(formatPhone(e.target.value))}
                    placeholder="(973) 000-0000"
                    aria-label="Phone"
                  />
                  <span className="slip-label">Anything else for the counter</span>
                  <input
                    className="slip-in"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Optional. Extra seasoning, cut it small, keep the heads"
                    aria-label="Note for the counter"
                  />
                </>
              )}

              {/* ---------- DONE ---------- */}
              {stage === "done" && (
                <>
                  <p className="slip-say">
                    Your slip is on the spike for <b>{name.trim()}</b>, {prettyDay(dayKey)} at{" "}
                    <b>{slot}</b>. Nothing was charged here. Pay at the counter, cash, card or EBT.
                  </p>
                  {note.trim() && (
                    <p className="slip-say">
                      Noted for the counter: <b>{note.trim()}</b>
                    </p>
                  )}
                  <p className="slip-fine">
                    If anything in the case ran out the counter will call {phone}.
                  </p>
                  <a className="slip-call" href={PHONE}>
                    Call the counter · {PHONE_LABEL}
                  </a>
                </>
              )}

              {/* ---------- THE SLIP ITSELF, always visible once it has a line ---------- */}
              {lines.length > 0 && !station && (
                <div className="slip-sheet">
                  <div className="slip-sheet-head">
                    <span>Slip</span>
                    <span>{lines.length} line{lines.length === 1 ? "" : "s"}</span>
                  </div>
                  <ul>
                    {lines.map((l) => (
                      <li key={l.key}>
                        <div className="line-main">
                          <span className="line-amt">{amountLabel(l.amount, l.sold)}</span>{" "}
                          <span className="line-name">{l.name}</span>
                          <span className="line-how">
                            {[l.cut, l.sold === "each" ? null : COOK_SHORT[l.cook]]
                              .filter(Boolean)
                              .join(" · ")}
                          </span>
                        </div>
                        {stage !== "done" && (
                          <div className="line-step">
                            <button onClick={() => bump(l.key, -1)} aria-label={`Less ${l.name}`}>
                              −
                            </button>
                            <button onClick={() => bump(l.key, 1)} aria-label={`More ${l.name}`}>
                              +
                            </button>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                  <div className="slip-total">
                    <span>Total</span>
                    <span className="scale-decides">
                      {hotOnly ? "Priced at the counter" : "The scale decides"}
                    </span>
                  </div>
                  <p className="slip-fine">
                    Market price, weighed in front of you. No app fee, no delivery cut, the whole
                    ticket stays in the store.
                  </p>
                </div>
              )}
            </div>

            {/* ---------- FOOT ---------- */}
            {!station && (
              <footer className="slip-foot">
                {stage === "pick" && (
                  <button
                    className="slip-go"
                    disabled={lines.length === 0}
                    onClick={() => setStage("who")}
                  >
                    {lines.length === 0 ? "Pick something first" : "Pickup details"}
                  </button>
                )}
                {stage === "who" && (
                  <>
                    <button className="slip-back-btn" onClick={() => setStage("pick")}>
                      ← Back
                    </button>
                    <button className="slip-go" disabled={!canSubmit} onClick={() => setStage("done")}>
                      Put it on the spike
                    </button>
                  </>
                )}
                {stage === "done" && (
                  <>
                    <button className="slip-back-btn" onClick={reset}>
                      Write another
                    </button>
                    <button className="slip-go" onClick={() => { reset(); setOpen(false); }}>
                      Done
                    </button>
                  </>
                )}
              </footer>
            )}
          </div>
        </div>
      )}

      <style>{`
        .slip-scrim {
          position: fixed; inset: 0; z-index: 90;
          background: rgba(13,28,30,0.62);
          backdrop-filter: blur(6px);
          display: grid; place-items: end center;
          padding: 0;
          animation: slipFade .22s ease both;
        }
        @keyframes slipFade { from { opacity: 0; } }
        .slip-card {
          position: relative;
          width: 100%;
          max-width: 560px;
          max-height: 100svh;
          height: 100svh;
          overflow: auto;
          background: var(--white);
          border-top: 5px solid var(--red);
          display: flex; flex-direction: column;
          animation: slipUp .42s cubic-bezier(.16,1,.3,1) both;
          box-shadow: 0 -20px 60px rgba(13,28,30,0.4);
        }
        @keyframes slipUp { from { transform: translateY(26px); opacity: .4; } }
        @media (min-width: 600px) {
          .slip-scrim { place-items: center; padding: 24px; }
          .slip-card { height: auto; max-height: calc(100svh - 48px); border-radius: 14px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .slip-scrim, .slip-card { animation: none; }
        }

        /* the spike: the little steel pin the slips hang on */
        .slip-spike {
          position: absolute; top: 10px; left: 50%; transform: translateX(-50%);
          width: 52px; height: 5px; border-radius: 3px;
          background: var(--sand-line);
        }

        .slip-head {
          display: flex; align-items: flex-start; justify-content: space-between; gap: 16px;
          padding: 26px 22px 14px;
          border-bottom: 1px solid var(--line-2);
          position: sticky; top: 0; z-index: 3;
          background: var(--white);
        }
        .slip-title {
          font-family: var(--font-display); font-weight: 600;
          font-size: clamp(26px, 6vw, 36px); line-height: 1;
          letter-spacing: -0.015em; color: var(--ink); margin-top: 12px;
        }
        .slip-x {
          flex: none; width: 36px; height: 36px; border-radius: 50%;
          border: 1px solid var(--line); background: var(--tile);
          color: var(--ink-2); display: grid; place-items: center; cursor: pointer;
          transition: background .2s, color .2s;
        }
        .slip-x:hover { background: var(--red); color: #fff; border-color: var(--red); }

        .slip-body { padding: 20px 22px 26px; flex: 1; }

        .slip-say { color: var(--ink-2); font-size: 15.5px; line-height: 1.55; margin-top: 6px; }
        .slip-say + .chips, .slip-say + .scale { margin-top: 14px; }
        .slip-say b { color: var(--ink); }
        .slip-fine {
          font-family: var(--font-mono); font-size: 11.5px; line-height: 1.6;
          letter-spacing: 0.02em; color: var(--ink-3); margin-top: 12px;
        }
        .slip-label {
          display: block; margin-top: 26px; margin-bottom: 10px;
          font-family: var(--font-mono); font-size: 11px; font-weight: 600;
          letter-spacing: 0.16em; text-transform: uppercase; color: var(--aqua-deep);
        }
        .slip-back {
          font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.08em;
          text-transform: uppercase; color: var(--aqua-deep); background: none; border: 0;
          padding: 0 0 14px; cursor: pointer;
        }

        /* ---- the scale ---- */
        .scale {
          display: grid; grid-template-columns: 56px 1fr 56px; align-items: center; gap: 12px;
          background: var(--foam); border: 1px solid var(--line); border-radius: 14px;
          padding: 16px 14px;
        }
        .scale-btn {
          width: 56px; height: 56px; border-radius: 50%; cursor: pointer;
          border: 1.5px solid var(--ink); background: var(--white); color: var(--ink);
          font-size: 24px; line-height: 1; display: grid; place-items: center;
          transition: background .2s, color .2s, border-color .2s;
        }
        .scale-btn:hover { background: var(--ink); color: #fff; }
        .scale-face { text-align: center; }
        .scale-read {
          display: block; font-family: var(--font-display); font-weight: 700;
          font-size: clamp(34px, 9vw, 46px); line-height: 1; color: var(--ink);
          letter-spacing: -0.02em; word-spacing: 0.14em;
        }
        .scale-unit {
          display: block; margin-top: 8px;
          font-family: var(--font-mono); font-size: 10.5px; letter-spacing: 0.16em;
          text-transform: uppercase; color: var(--ink-3);
        }
        .rail {
          display: flex; align-items: flex-end; gap: 3px; margin-top: 14px;
          padding: 0 2px 2px; border-bottom: 1px solid var(--line);
        }
        .notch {
          flex: 1; height: 14px; border: 0; padding: 0; cursor: pointer; border-radius: 1px;
          background: var(--line); transition: background .18s, height .18s;
        }
        .notch.full { height: 22px; }
        .notch.on { background: var(--red); }

        /* ---- chips ---- */
        .chips { display: flex; flex-wrap: wrap; gap: 8px; }
        .chip {
          font-family: var(--font-mono); font-size: 12px; font-weight: 600;
          letter-spacing: 0.06em; text-transform: uppercase;
          padding: 10px 14px; border-radius: 999px; cursor: pointer;
          border: 1.5px solid var(--line); background: var(--white); color: var(--ink-2);
          transition: background .2s, color .2s, border-color .2s;
        }
        .chip:hover { border-color: var(--aqua); color: var(--aqua-deep); }
        .chip.on { background: var(--ink); border-color: var(--ink); color: #fff; }

        /* ---- the case list ---- */
        .case-list { list-style: none; margin: 0; padding: 0; }
        .case-row {
          width: 100%; display: flex; align-items: center; gap: 12px; cursor: pointer;
          padding: 14px 4px; background: none; border: 0;
          border-bottom: 1px solid var(--line-2); text-align: left;
          transition: background .18s, padding-left .18s;
        }
        .case-row:hover { background: var(--tile); padding-left: 10px; }
        .case-name {
          flex: 1; font-family: var(--font-display); font-weight: 600; font-size: 20px;
          color: var(--ink); line-height: 1.1;
        }
        .case-note {
          display: block; font-family: var(--font-mono); font-style: normal;
          font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--ink-3); margin-top: 5px;
        }
        .case-sold {
          font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.1em;
          text-transform: uppercase; color: var(--aqua-deep);
        }
        .case-arrow { color: var(--red); font-size: 17px; width: 18px; text-align: center; }

        /* ---- pickup slots ---- */
        .slots {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 12px;
          max-height: 190px; overflow: auto;
        }
        @media (min-width: 420px) { .slots { grid-template-columns: repeat(4, 1fr); } }
        .slot {
          font-family: var(--font-mono); font-size: 12px; padding: 10px 0; cursor: pointer;
          border: 1.5px solid var(--line); border-radius: 8px; background: var(--white);
          color: var(--ink-2); transition: background .2s, color .2s, border-color .2s;
        }
        .slot:hover { border-color: var(--aqua); }
        .slot.on { background: var(--red); border-color: var(--red); color: #fff; }
        .slip-in {
          width: 100%; padding: 14px 15px; font-family: var(--font-body); font-size: 16px;
          color: var(--ink); background: var(--tile);
          border: 1.5px solid var(--line); border-radius: 10px;
        }
        .slip-in::placeholder { color: var(--ink-3); }
        .slip-in:focus { outline: 2px solid var(--aqua-deep); outline-offset: 2px; }

        /* ---- the slip sheet ---- */
        .slip-sheet {
          margin-top: 28px; padding: 18px 18px 16px;
          background: var(--sand); border: 1px solid var(--sand-line); border-radius: 12px;
        }
        .slip-sheet-head {
          display: flex; justify-content: space-between;
          font-family: var(--font-mono); font-size: 11px; font-weight: 600;
          letter-spacing: 0.16em; text-transform: uppercase; color: var(--ink-2);
          padding-bottom: 12px; border-bottom: 1px dashed var(--sand-line);
        }
        .slip-sheet ul { list-style: none; margin: 0; padding: 0; }
        .slip-sheet li {
          display: flex; align-items: flex-start; gap: 12px;
          padding: 13px 0; border-bottom: 1px dashed var(--sand-line);
        }
        .line-main { flex: 1; }
        .line-amt {
          font-family: var(--font-mono); font-size: 13px; font-weight: 700;
          letter-spacing: 0.06em; color: var(--red-deep);
        }
        .line-name { font-family: var(--font-display); font-weight: 600; font-size: 17px; color: var(--ink); }
        .line-how {
          display: block; margin-top: 4px;
          font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.08em;
          text-transform: uppercase; color: var(--ink-2);
        }
        .line-step { display: flex; gap: 6px; flex: none; }
        .line-step button {
          width: 30px; height: 30px; border-radius: 50%; cursor: pointer;
          border: 1px solid var(--sand-line); background: rgba(255,255,255,0.7);
          color: var(--ink); font-size: 16px; line-height: 1;
        }
        .line-step button:hover { background: var(--white); }
        .slip-total {
          display: flex; justify-content: space-between; align-items: baseline;
          padding-top: 14px;
          font-family: var(--font-mono); font-size: 11px; font-weight: 600;
          letter-spacing: 0.16em; text-transform: uppercase; color: var(--ink-2);
        }
        .scale-decides {
          font-family: var(--font-serif); font-style: italic; font-weight: 500;
          font-size: 19px; letter-spacing: 0; text-transform: none; color: var(--red-deep);
        }

        /* ---- foot ---- */
        .slip-foot {
          position: sticky; bottom: 0; z-index: 3;
          display: flex; gap: 10px; align-items: center;
          padding: 14px 22px calc(14px + env(safe-area-inset-bottom));
          background: rgba(255,255,255,0.94);
          backdrop-filter: blur(10px);
          border-top: 1px solid var(--line);
        }
        .slip-go {
          flex: 1;
          font-family: var(--font-mono); font-size: 13px; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 16px 22px; border-radius: 999px; border: 0; cursor: pointer;
          background: var(--red); color: #fff;
          box-shadow: 0 8px 22px rgba(226,58,35,0.28);
          transition: background .2s, opacity .2s;
        }
        .slip-go:hover:not(:disabled) { background: var(--red-deep); }
        .slip-go:disabled { opacity: 0.34; cursor: not-allowed; box-shadow: none; }
        .slip-body > .slip-go { width: 100%; margin-top: 26px; }
        .slip-back-btn {
          font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.1em;
          text-transform: uppercase; color: var(--ink-2); background: none; cursor: pointer;
          border: 1.5px solid var(--line); border-radius: 999px; padding: 15px 18px;
        }
        .slip-back-btn:hover { border-color: var(--ink); color: var(--ink); }
        .slip-call {
          display: inline-flex; margin-top: 18px;
          font-family: var(--font-mono); font-size: 13px; font-weight: 600;
          letter-spacing: 0.1em; text-transform: uppercase;
          padding: 14px 20px; border-radius: 999px;
          border: 1.5px solid var(--ink); color: var(--ink);
        }
        .slip-call:hover { border-color: var(--aqua-deep); color: var(--aqua-deep); }
      `}</style>
    </>
  );
}
