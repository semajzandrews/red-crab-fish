import Nav from "./components/Nav";
import Ticker from "./components/Ticker";
import CatchBoard from "./components/CatchBoard";
import { CrabMark, FishMark } from "./components/Glyphs";

const PHONE = "tel:+19736772125";
const PHONE_LABEL = "(973) 677-2125";
const MAP_SRC =
  "https://www.google.com/maps?q=Red+Crab+%26+Fish+1+Park+St+Orange+NJ+07050&output=embed";

const HOURS = [
  ["Sunday", "9:00 AM to 3:30 PM"],
  ["Monday", "8:30 AM to 6:30 PM"],
  ["Tuesday", "8:30 AM to 6:30 PM"],
  ["Wednesday", "8:30 AM to 6:30 PM"],
  ["Thursday", "8:30 AM to 6:30 PM"],
  ["Friday", "8:30 AM to 6:30 PM"],
  ["Saturday", "8:30 AM to 6:30 PM"],
];

const REVIEWS = [
  { quote: "One of my favorite places to get fish. Fish is really fresh, the service is great, and it stays packed in here.", name: "Rush F." },
  { quote: "Wide variety of fresh, wild-caught seafood at market price. The staff is friendly and knowledgeable, and the experience is always excellent.", name: "Kerwin K." },
  { quote: "The service is organized and fast, and you will love the variety of fish they have. FYI, they take EBT.", name: "Shaaila P." },
];

export default function Page() {
  return (
    <>
      <Nav />
      <main id="top">
        {/* ---------------- HERO ---------------- */}
        <section className="hero">
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <span className="kicker reveal">Fresh Seafood Market · City of Orange, NJ</span>
                <h1 className="reveal" data-delay="60ms" style={{ marginTop: 20 }}>
                  The block runs on{" "}
                  <span className="serif-em" style={{ color: "var(--accent)" }}>
                    fresh fish.
                  </span>
                </h1>
                <p className="lede reveal" data-delay="140ms" style={{ marginTop: 22 }}>
                  Park Street&apos;s fish market since the neighborhood can remember. Pick
                  your fish at market price, we scale it, clean it and fillet it your way,
                  or fry and steam it while you wait.
                </p>
                <div className="reveal" data-delay="200ms" style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 30 }}>
                  <a className="btn btn-primary" href={PHONE}>Call to order</a>
                  <a className="btn btn-ghost" href="#fry">The Friday fish fry</a>
                </div>
                <div className="hero-stats reveal" data-delay="260ms">
                  <span><b>4.2★</b> · 352 reviews</span>
                  <span>Open 7 days</span>
                  <span>Cash · Card · <b>EBT</b></span>
                </div>
              </div>

              <div className="hero-photo fig warmwash reveal" data-delay="120ms">
                <img src="/images/hero-counter.jpg" alt="Rows of fresh whole fish at the Red Crab & Fish market counter" />
              </div>
            </div>
          </div>
        </section>

        <Ticker />

        {/* ---------------- CATCH BOARD (signature) ---------------- */}
        <section className="section" id="counter" style={{ background: "var(--paper-2)" }}>
          <div className="wrap">
            <div className="board-wrap">
              <CatchBoard />
              <div className="reveal" data-delay="120ms">
                <span className="kicker">Walk in and look</span>
                <h2 style={{ fontSize: "clamp(32px, 5vw, 56px)", marginTop: 16 }}>
                  We mark the catch fresh every morning.
                </h2>
                <p className="lede" style={{ marginTop: 16 }}>
                  The boats decide the day, so the board changes and the price is the
                  market price. Point to what looks good. We bag it whole, fillet it, or
                  send it straight to the fryer. Same fish, your call.
                </p>
                <p style={{ fontFamily: "var(--font-sign)", textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-deep)", marginTop: 22, fontSize: 16 }}>
                  Cleaned · Filleted · Fried · Steamed
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- MARKET + WE CLEAN IT ---------------- */}
        <section className="section" id="market" style={{ background: "var(--paper)" }}>
          <div className="wrap">
            <span className="kicker reveal">The fresh counter</span>
            <h2 className="reveal" data-delay="60ms" style={{ fontSize: "clamp(32px, 5vw, 56px)", marginTop: 16, maxWidth: "20ch" }}>
              You see it on the ice. We clean it at the counter.
            </h2>

            <div className="split" style={{ marginTop: 38 }}>
              <div className="panel reveal">
                <div className="fig warmwash" style={{ aspectRatio: "5 / 4" }}>
                  <img src="/images/market-counter.jpg" alt="Stainless steel counter lined with whole fish on ice" />
                </div>
                <div style={{ padding: "26px 26px 30px" }}>
                  <h3 style={{ fontSize: 26 }}>Pick it fresh</h3>
                  <p style={{ color: "var(--ink-2)", marginTop: 10 }}>
                    Whole fish laid out on crushed ice, wild-caught, so you see exactly
                    what you are taking home. Cooking oil and seasoned cornmeal batter sit
                    right on the shelf for the fry at home.
                  </p>
                </div>
              </div>

              <div className="panel reveal" data-delay="100ms">
                <div className="fig warmwash" style={{ aspectRatio: "5 / 4" }}>
                  <img src="/images/fillet.jpg" alt="Hands cleaning and filleting a fresh fish at the counter" />
                </div>
                <div style={{ padding: "26px 26px 30px" }}>
                  <h3 style={{ fontSize: 26 }}>We clean it your way</h3>
                  <p style={{ color: "var(--ink-2)", marginTop: 10 }}>
                    Scaled, headed, gutted, butterflied, or filleted, no extra charge. The
                    line moves quick and the crew knows fish. Tell us how you cook it and
                    we cut it to match.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- DIVIDER: FRIDAY FISH FRY ---------------- */}
        <section className="fig warmwash" style={{ height: "clamp(240px, 40vw, 440px)" }}>
          <img src="/images/fry-basket.jpg" alt="A basket of golden fried fish and fries on paper" />
          <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", zIndex: 3, padding: 24 }}>
            <p style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "#fff7ee", textAlign: "center", fontSize: "clamp(26px, 5vw, 56px)", letterSpacing: "-0.02em", lineHeight: 1.05, maxWidth: "20ch", textShadow: "0 3px 26px rgba(0,0,0,0.45)" }}>
              Friday means{" "}
              <span className="serif-em" style={{ color: "var(--gold)" }}>fish fry.</span>
            </p>
          </div>
        </section>

        {/* ---------------- THE FRY ---------------- */}
        <section className="section" id="fry" style={{ background: "var(--paper-2)" }}>
          <div className="wrap">
            <span className="kicker gold reveal">Or let the kitchen cook</span>
            <div className="reveal" data-delay="60ms" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: 18, marginTop: 16 }}>
              <h2 style={{ fontSize: "clamp(32px, 5vw, 58px)", maxWidth: "16ch" }}>
                The whiting sandwich the block runs on.
              </h2>
              <p className="lede" style={{ maxWidth: "40ch" }}>
                Three pieces of whiting, cornmeal-crisp on soft white bread, hot sauce if
                you want it. The other half of the store fries and steams to order.
              </p>
            </div>

            <div className="split" style={{ marginTop: 38, alignItems: "stretch" }}>
              <div className="panel reveal steam-host" style={{ overflow: "visible" }}>
                <div className="steam" aria-hidden><span /><span /><span /></div>
                <div className="fig warmwash" style={{ aspectRatio: "16 / 12", borderRadius: "5px 5px 0 0" }}>
                  <img src="/images/fried-fish-plate.jpg" alt="Fried whole fish with fried plantains and slaw on a banana leaf" />
                </div>
                <div style={{ padding: "24px 26px 28px" }}>
                  <h3 style={{ fontSize: 24 }}>Fried whole, island style</h3>
                  <p style={{ color: "var(--ink-2)", marginTop: 8 }}>
                    A whole fish fried crisp with plantains and slaw, the plate the
                    regulars line up for on a Friday afternoon.
                  </p>
                </div>
              </div>

              <div className="reveal" data-delay="100ms" style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: 24 }}>
                {[
                  { img: "/images/fried-shrimp.jpg", t: "Fried shrimp & crab sticks", n: "Golden and hot, out fast for the lunch line." },
                  { img: "/images/steamed-crab.jpg", t: "Steamed crab & shrimp", n: "Seasoned and steamed to order while you wait." },
                ].map((k) => (
                  <div className="panel" key={k.t} style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", alignItems: "stretch" }}>
                    <div className="fig warmwash" style={{ minHeight: 150 }}>
                      <img src={k.img} alt={k.t} />
                    </div>
                    <div style={{ padding: "20px 22px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                      <h3 style={{ fontSize: 21 }}>{k.t}</h3>
                      <p style={{ color: "var(--ink-2)", marginTop: 6, fontSize: 15 }}>{k.n}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal" style={{ marginTop: 34, fontFamily: "var(--font-sign)", fontSize: 16, letterSpacing: "0.05em", textTransform: "uppercase", color: "var(--ink-2)" }}>
              <span style={{ color: "var(--accent)" }}>●</span> Cash, card, and EBT welcome at the counter.
            </div>
          </div>
        </section>

        {/* ---------------- PROOF ---------------- */}
        <section className="section" id="proof" style={{ background: "var(--paper)" }}>
          <div className="wrap">
            <span className="kicker reveal">Why the line stays long</span>
            <div className="reveal" data-delay="60ms" style={{ display: "flex", gap: "24px 54px", flexWrap: "wrap", alignItems: "end", marginTop: 22 }}>
              <div className="stat-num">4.2<span className="unit">★</span></div>
              <div style={{ paddingBottom: 8 }}>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 24 }}>352 reviews</div>
                <div style={{ color: "var(--ink-2)" }}>from the neighborhood that actually shops here</div>
              </div>
            </div>

            <div className="split" style={{ marginTop: 42 }}>
              {REVIEWS.map((r, i) => (
                <blockquote className="panel reveal" key={r.name} data-delay={`${i * 80}ms`} style={{ padding: "28px 26px", margin: 0 }}>
                  <p className="quote"><span className="quote-em">“</span>{r.quote}<span className="quote-em">”</span></p>
                  <footer style={{ marginTop: 18, fontFamily: "var(--font-sign)", fontSize: 15, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--accent-deep)" }}>
                    {r.name}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- VISIT ---------------- */}
        <section className="section" id="visit" style={{ background: "var(--paper-2)" }}>
          <div className="wrap">
            <div className="split" style={{ alignItems: "stretch" }}>
              <div className="reveal">
                <span className="kicker">Visit the counter</span>
                <h2 style={{ fontSize: "clamp(32px, 5vw, 56px)", marginTop: 16 }}>1 Park Street.</h2>
                <p className="lede" style={{ marginTop: 14 }}>
                  On the corner of Park Street in City of Orange, under the red awning.
                  Open seven days, no website needed, just walk in.
                </p>

                <div style={{ marginTop: 28 }}>
                  {HOURS.map(([d, h]) => (
                    <div className="hours-row" key={d}>
                      <span>{d}</span>
                      <span className="h">{h}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 28 }}>
                  <a className="btn btn-primary" href={PHONE}>Call · {PHONE_LABEL}</a>
                  <a className="btn btn-ghost" href="https://www.google.com/maps/dir/?api=1&destination=Red+Crab+%26+Fish+1+Park+St+Orange+NJ+07050" target="_blank" rel="noopener noreferrer">Get directions</a>
                </div>
              </div>

              <div className="panel reveal" data-delay="100ms" style={{ minHeight: 380 }}>
                <iframe
                  className="map-frame"
                  src={MAP_SRC}
                  title="Map to Red Crab & Fish, 1 Park St, City of Orange, NJ"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{ height: "100%" }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- FOOTER ---------------- */}
        <footer style={{ background: "var(--ink)", color: "var(--paper)", padding: "52px 0 44px" }}>
          <div className="wrap" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 28 }}>
            <div>
              <div className="brand">
                <span className="brand-glyphs">
                  <CrabMark size={24} />
                  <FishMark size={24} />
                </span>
                <span className="brand-name" style={{ color: "var(--paper)" }}>
                  Red Crab <span style={{ color: "var(--accent)", fontStyle: "italic" }}>&amp;</span> Fish
                </span>
              </div>
              <p style={{ color: "rgba(245,236,217,0.6)", marginTop: 14, fontSize: 14, maxWidth: "34ch" }}>
                Fresh seafood market and fry counter. 1 Park St, City of Orange, NJ 07050.
              </p>
            </div>
            <div style={{ fontFamily: "var(--font-sign)", fontSize: 15, letterSpacing: "0.05em", textTransform: "uppercase", color: "rgba(245,236,217,0.78)", lineHeight: 2 }}>
              <div><a href={PHONE}>{PHONE_LABEL}</a></div>
              <div>Open 7 days · 8:30 AM to 6:30 PM</div>
              <div>Sunday · 9:00 AM to 3:30 PM</div>
              <div>Cash · Card · EBT</div>
            </div>
          </div>
          <div className="wrap" style={{ marginTop: 28, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(245,236,217,0.4)" }}>
            <a href="https://bysemaj.com" target="_blank" rel="noreferrer" style={{ color: "inherit", textDecoration: "none" }}>Built · bysemaj.com</a>
          </div>
        </footer>
      </main>
    </>
  );
}
