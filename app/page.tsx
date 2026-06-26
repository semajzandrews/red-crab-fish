import Nav from "./components/Nav";
import Caustics from "./components/Caustics";
import { CrabMark, FishMark } from "./components/Glyphs";

// In a REVIEW subpath build, static <img src="/images/..."> paths are NOT
// rewritten by assetPrefix, so prepend the same prefix for the photos. Prod
// (no REVIEW_PREFIX) stays root-absolute. Trailing slash trimmed.
const BASE = (process.env.REVIEW_PREFIX || "").replace(/\/$/, "");
const img = (name: string) => `${BASE}/images/${name}.jpg`;

const PHONE = "tel:+19736772125";
const PHONE_LABEL = "(973) 677-2125";
const MAP_SRC =
  "https://www.google.com/maps?q=Red+Crab+%26+Fish+3+Park+St+Orange+NJ+07050&z=15&output=embed";
const DIRECTIONS =
  "https://www.google.com/maps/dir/?api=1&destination=Red+Crab+%26+Fish+3+Park+St+Orange+NJ+07050";

const HOURS: [string, string][] = [
  ["Monday", "8 AM - 7 PM"],
  ["Tuesday", "8 AM - 7 PM"],
  ["Wednesday", "8 AM - 7 PM"],
  ["Thursday", "8 AM - 7 PM"],
  ["Friday", "8 AM - 7 PM"],
  ["Saturday", "8 AM - 7 PM"],
  ["Sunday", "8 AM - 4:30 PM"],
];
// today index for the hours table (0=Mon ... 6=Sun)
const todayIdx = (new Date().getDay() + 6) % 7;

const REVIEWS = [
  {
    quote:
      "One of my favorite places to get fish. Fish is really fresh, the service is great, and it stays packed in here.",
    name: "Rush F.",
  },
  {
    quote:
      "Wide variety of fresh seafood at market price. The staff is friendly and knows their fish, and the experience is always excellent.",
    name: "Kerwin K.",
  },
  {
    quote:
      "The service is organized and fast, and you will love the variety of fish they have. FYI, they take EBT.",
    name: "Shaaila P.",
  },
];

// The catch board — real fish on ice, today's case. (Photos are the business's
// own category imagery; price stays "market price" per recon.)
const CATCH = [
  { img: "snapper", name: "Red Snapper", note: "Whole, on ice", alt: "Whole red snapper packed in crushed ice at the counter" },
  { img: "whiting", name: "Whiting", note: "The fry favorite", alt: "Fresh silver whiting laid out on crushed ice", pill: "Fry it" },
  { img: "blue-crab", name: "Blue Crab", note: "Live, by the dozen", alt: "Live blue crabs piled in the tank" },
  { img: "porgy", name: "Porgy", note: "Whole, bright-eyed", alt: "Two fresh whole porgy on a marble counter" },
  { img: "croaker", name: "Croaker", note: "Whole, on ice", alt: "Fresh croaker arranged on crushed ice in the case" },
  { img: "shrimp", name: "Gulf Shrimp", note: "Steam or fry", alt: "Fresh shrimp on ice" },
  { img: "salmon", name: "Salmon", note: "Cut to order", alt: "Fresh salmon steaks on a bed of ice" },
  { img: "mackerel", name: "Spanish Mackerel", note: "Whole, iridescent", alt: "Fresh whole mackerel with iridescent skin" },
];

const TICKER = [
  "Catfish",
  "Whiting",
  "Red Snapper",
  "Porgy",
  "Croaker",
  "Blue Crab",
  "Gulf Shrimp",
  "Spanish Mackerel",
  "Salmon",
  "Lobster",
  "Crab Sticks",
];

export default function Page() {
  return (
    <>
      <Nav />
      <main id="top">
        {/* ================= HERO ================= */}
        <section className="hero">
          <div className="hero-bg" aria-hidden="true">
            <img src={img("hero-counter")} alt="" />
            <div className="hero-caustic">
              <Caustics />
            </div>
            <div className="hero-scrim" />
          </div>

          <div className="wrap hero-inner">
            <span className="tag reveal">3 Park Street · City of Orange, NJ</span>
            <h1 className="h-xl reveal" style={{ marginTop: 20 }}>
              Fresh off the ice,
              <br />
              <span className="em">cleaned your way.</span>
            </h1>
            <p className="lede reveal" style={{ marginTop: 22 }}>
              The neighborhood fish market on Park Street for thirty-two years. Point
              to a whole fish at market price, we scale it, clean it and fillet it the
              way you cook it, or send it straight to the fryer while you wait.
            </p>
            <div
              className="reveal"
              style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 30 }}
            >
              <a className="btn btn-primary" href={PHONE}>
                Call to order
              </a>
              <a className="btn btn-light" href="#catch">
                See today&apos;s catch
              </a>
            </div>

            <div className="hero-meta reveal">
              <span>
                <b>4.2</b> <span style={{ color: "#ffb86b" }}>★</span> · 352 reviews
              </span>
              <span className="dot" />
              <span>Open 7 days</span>
              <span className="dot" />
              <span>
                Cash · Card · <b>EBT</b>
              </span>
            </div>
          </div>

          <div className="scroll-cue" aria-hidden="true">
            <span />
          </div>
        </section>

        {/* ===== ticker of the catch (crab-red band) ===== */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[...TICKER, ...TICKER].map((t, i) => (
              <span key={i} className="ticker-item">
                {t}
                <span className="ticker-sep">◆</span>
              </span>
            ))}
          </div>
        </div>

        {/* ================= CATCH BOARD (signature: the fresh case) ================= */}
        <section className="section catch" id="catch">
          <div className="wrap">
            <div className="catch-head reveal">
              <div>
                <span className="tag">Today&apos;s catch</span>
                <h2 className="h-lg" style={{ marginTop: 16, maxWidth: "15ch" }}>
                  The <span className="serif">case</span> changes
                  <br />
                  with the morning.
                </h2>
              </div>
              <p className="lede" style={{ alignSelf: "end" }}>
                Wild whole fish, delivered and iced down fresh. What you see on the ice
                is what you take home. Everything is market price, and whatever you
                pick we clean it free at the counter.
              </p>
            </div>

            <div className="catch-grid">
              {CATCH.map((c) => (
                <figure className="catch-card reveal" key={c.img}>
                  {c.pill ? <span className="pill">{c.pill}</span> : null}
                  <img src={img(c.img)} alt={c.alt} loading="lazy" />
                  <figcaption>
                    <div className="name">{c.name}</div>
                    <div className="note">{c.note}</div>
                  </figcaption>
                </figure>
              ))}
            </div>

            <p className="catch-foot reveal">
              <span style={{ color: "var(--aqua-deep)", fontSize: "0.8em" }}>◆</span>
              <span>
                Also at the case: <b>lobster</b>, crab sticks, and the daily fresh
                catch. Ask the counter what came in.
              </span>
            </p>
          </div>
        </section>

        {/* ================= THE COUNTER (clean it your way) — warm sand ================= */}
        <section className="section counter" id="counter">
          <div className="wrap">
            <span className="tag cy reveal">At the counter</span>
            <h2 className="h-lg reveal" style={{ marginTop: 16, maxWidth: "18ch" }}>
              You see it on the ice.{" "}
              <span className="em-cy">We clean it</span> in front of you.
            </h2>

            <div className="counter-grid" style={{ marginTop: 44 }}>
              <figure className="counter-feature reveal">
                <img
                  src={img("fillet")}
                  alt="Hands filleting a fresh fish on the cutting board at the counter"
                />
                <figcaption>
                  <span className="step">01</span>
                  <h3 className="h-md">Cleaned your way</h3>
                  <p>
                    Scaled, headed, gutted, butterflied or filleted, skin on or off.
                    Tell us how you cook it and we cut it to match. No charge. The line
                    moves quick and the crew knows fish.
                  </p>
                </figcaption>
              </figure>

              <div className="counter-side">
                <figure className="counter-card reveal">
                  <img
                    src={img("market-counter")}
                    alt="Stainless counter lined with whole fish on crushed ice"
                  />
                  <figcaption>
                    <span className="step">02</span>
                    <h3>On crushed ice</h3>
                    <p>Whole fish laid out fresh so you see exactly what you take home.</p>
                  </figcaption>
                </figure>
                <figure className="counter-card reveal">
                  <img
                    src={img("ice-band")}
                    alt="Close up of fresh whole fish packed in crushed ice"
                  />
                  <figcaption>
                    <span className="step">03</span>
                    <h3>Wild and bright</h3>
                    <p>Clear eyes, firm flesh, iced down every morning.</p>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ===== full-bleed fry divider ===== */}
        <section className="fry-divider" aria-label="Friday fish fry">
          <img
            src={img("fish-frying")}
            alt="Golden crispy fried fish with seasoned fries, tartar sauce and a lemon wedge"
          />
          <div className="fry-divider-text">
            <span className="tag">The kitchen side</span>
            <p className="h-lg" style={{ marginTop: 14 }}>
              Friday means <span className="em">fish fry.</span>
            </p>
          </div>
        </section>

        {/* ================= FRIED & STEAMED ================= */}
        <section className="section kitchen" id="kitchen">
          <div className="wrap">
            <div className="kitchen-head reveal">
              <h2 className="h-lg" style={{ maxWidth: "15ch" }}>
                Or let the kitchen <span className="em">cook it hot.</span>
              </h2>
              <p className="lede">
                Half the store is a fry counter. Deep-fried fish, fried shrimp and crab
                sticks out fast for the lunch line, or seasoned and steamed to order
                while you wait. Try the fried whiting sandwich.
              </p>
            </div>

            <div className="kitchen-grid" style={{ marginTop: 44 }}>
              <figure className="plate plate-tall reveal">
                <img
                  src={img("fried-fish-plate")}
                  alt="Whole fried fish with sweet plantains and slaw on a banana leaf"
                />
                <figcaption>
                  <h3 className="h-md">Fried whole, island style</h3>
                  <p>
                    A whole fish fried crisp with sweet plantains and slaw, the plate
                    the regulars line up for on a Friday afternoon.
                  </p>
                </figcaption>
              </figure>

              <div className="plate-stack">
                <figure className="plate reveal">
                  <img
                    src={img("fry-basket")}
                    alt="Basket of golden fried fish and french fries on paper"
                  />
                  <figcaption>
                    <h3>Fried fish &amp; fries</h3>
                    <p>Cornmeal-crisp and hot, out the door for the lunch run.</p>
                  </figcaption>
                </figure>
                <figure className="plate reveal">
                  <img
                    src={img("steamed-crab")}
                    alt="Seasoned steamed blue crab piled in the steamer"
                  />
                  <figcaption>
                    <h3>Steamed crab &amp; shrimp</h3>
                    <p>Seasoned and steamed to order, cracked open at the counter.</p>
                  </figcaption>
                </figure>
              </div>
            </div>

            <p className="catch-foot reveal" style={{ marginTop: 36 }}>
              <span style={{ color: "var(--red)", fontSize: "0.8em" }}>◆</span>
              <span>Cash, card and EBT welcome at the counter.</span>
            </p>
          </div>
        </section>

        {/* ================= PROOF ================= */}
        <section className="section proof">
          <div className="wrap">
            <div className="proof-head reveal">
              <span className="tag cy">Why the line stays long</span>
              <div className="proof-stat">
                <span className="big">
                  4.2<span className="star">★</span>
                </span>
                <div>
                  <div className="big-sub">352 reviews</div>
                  <div className="big-cap">from the neighborhood that shops here</div>
                </div>
              </div>
            </div>

            <div className="proof-grid" style={{ marginTop: 44 }}>
              {REVIEWS.map((r) => (
                <blockquote className="review reveal" key={r.name}>
                  <p className="quote">{r.quote}</p>
                  <footer>{r.name} · Google review</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* ================= VISIT ================= */}
        <section className="section visit" id="visit">
          <div className="wrap visit-grid">
            <div className="reveal">
              <span className="tag">Visit the counter</span>
              <h2 className="h-lg" style={{ marginTop: 16 }}>
                3 Park Street.
              </h2>
              <p className="lede" style={{ marginTop: 16 }}>
                On Park Street in the City of Orange, a fish market that has run on this
                block for thirty-two years. Walk in, point at the ice, take it home
                cleaned. Delivery is available too.
              </p>

              <div className="visit-feats">
                <span className="visit-feat">Wheelchair accessible</span>
                <span className="visit-feat">Delivery available</span>
                <span className="visit-feat">Cash · Card · EBT</span>
              </div>

              <div className="hours-block" style={{ marginTop: 26 }}>
                {HOURS.map(([d, h], i) => (
                  <div className={`hours-row${i === todayIdx ? " today" : ""}`} key={d}>
                    <span className="d">{d}</span>
                    <span className="h">{h}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 28 }}>
                <a className="btn btn-primary" href={PHONE}>
                  Call · {PHONE_LABEL}
                </a>
                <a
                  className="btn btn-ghost"
                  href={DIRECTIONS}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions
                </a>
              </div>
            </div>

            <div
              className="map-frame reveal"
              style={{ minHeight: "clamp(340px, 52vw, 480px)" }}
            >
              <iframe
                src={MAP_SRC}
                title="Map to Red Crab and Fish, 3 Park Street, City of Orange, NJ 07050"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ height: "100%", minHeight: "clamp(340px, 52vw, 480px)" }}
              />
            </div>
          </div>
        </section>

        {/* ================= FOOTER ================= */}
        <footer className="footer">
          <div className="wrap">
            <div className="footer-top">
              <div>
                <div className="footer-brand">
                  <span style={{ color: "var(--red)", display: "inline-flex" }}>
                    <CrabMark size={28} />
                  </span>
                  <span style={{ color: "var(--aqua-pale)", display: "inline-flex" }}>
                    <FishMark size={26} />
                  </span>
                  <span className="footer-name">
                    Red Crab <span style={{ color: "var(--red)" }}>&amp;</span> Fish
                  </span>
                </div>
                <p className="footer-blurb">
                  The neighborhood fish market and fry counter. Whole fish on ice at
                  market price, cleaned your way, fried and steamed to order.
                </p>
              </div>

              <div className="footer-cols">
                <div>
                  <span className="footer-label">Find us</span>
                  <p>3 Park St</p>
                  <p>City of Orange, NJ 07050</p>
                  <a
                    href={DIRECTIONS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    Directions
                  </a>
                </div>
                <div>
                  <span className="footer-label">Hours</span>
                  <p>Mon - Sat · 8 AM - 7 PM</p>
                  <p>Sunday · 8 AM - 4:30 PM</p>
                  <span className="footer-pay">Cash · Card · EBT</span>
                </div>
                <div>
                  <span className="footer-label">Order</span>
                  <a href={PHONE} className="footer-link strong">
                    {PHONE_LABEL}
                  </a>
                  <p>Call ahead and it&apos;s ready.</p>
                </div>
              </div>
            </div>

            <div className="footer-bar">
              <span>© {new Date().getFullYear()} Red Crab &amp; Fish</span>
              <a
                href="https://bysemaj.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bysemaj"
              >
                Built by <span>bysemaj.com</span>
              </a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
