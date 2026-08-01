/**
 * Red Crab & Fish, the single source of truth for the case, the kitchen, the
 * cutting options and the hours math.
 *
 * The printed catch board on the page and the order slip both read from here,
 * so the two can never drift apart.
 *
 * PRICES: there are none, on purpose. This shop sells whole fish at market
 * price by the pound and the site publishes no numbers anywhere. Nothing is
 * invented here. The slip records what you want and how much of it, and the
 * scale at the counter decides the total.
 */

export type Sold = "lb" | "dozen" | "each";
export type Cook = "raw" | "fried" | "steamed";

export type CaseItem = {
  id: string;
  name: string;
  /** photo basename in /images, when the catch board shows this one */
  img?: string;
  /** short line under the name on the catch board */
  note?: string;
  /** alt text for the catch board photo */
  alt?: string;
  /** red pill on the catch board */
  pill?: string;
  /** true when the fish is on the printed catch board, not just the ticker */
  onBoard?: boolean;
  sold: Sold;
  /** finfish take a knife; shellfish do not */
  cuts: boolean;
  cook: Cook[];
};

/** The fresh case. Every fish here is on the recon list, nothing added. */
export const CASE: CaseItem[] = [
  {
    id: "snapper",
    name: "Red Snapper",
    img: "snapper",
    note: "Whole, on ice",
    alt: "Whole red snapper packed in crushed ice at the counter",
    onBoard: true,
    sold: "lb",
    cuts: true,
    cook: ["raw", "fried"],
  },
  {
    id: "whiting",
    name: "Whiting",
    img: "whiting",
    note: "The fry favorite",
    alt: "Fresh silver whiting laid out on crushed ice",
    pill: "Fry it",
    onBoard: true,
    sold: "lb",
    cuts: true,
    cook: ["raw", "fried"],
  },
  {
    id: "blue-crab",
    name: "Blue Crab",
    img: "blue-crab",
    note: "Live, by the dozen",
    alt: "Live blue crabs piled in the tank",
    onBoard: true,
    sold: "dozen",
    cuts: false,
    cook: ["raw", "steamed"],
  },
  {
    id: "porgy",
    name: "Porgy",
    img: "porgy",
    note: "Whole, bright-eyed",
    alt: "Two fresh whole porgy on a marble counter",
    onBoard: true,
    sold: "lb",
    cuts: true,
    cook: ["raw", "fried"],
  },
  {
    id: "croaker",
    name: "Croaker",
    img: "croaker",
    note: "Whole, on ice",
    alt: "Fresh croaker arranged on crushed ice in the case",
    onBoard: true,
    sold: "lb",
    cuts: true,
    cook: ["raw", "fried"],
  },
  {
    id: "shrimp",
    name: "Gulf Shrimp",
    img: "shrimp",
    note: "Steam or fry",
    alt: "Fresh shrimp on ice",
    onBoard: true,
    sold: "lb",
    cuts: false,
    cook: ["raw", "fried", "steamed"],
  },
  {
    id: "salmon",
    name: "Salmon",
    img: "salmon",
    note: "Cut to order",
    alt: "Fresh salmon steaks on a bed of ice",
    onBoard: true,
    sold: "lb",
    cuts: true,
    cook: ["raw", "fried"],
  },
  {
    id: "mackerel",
    name: "Spanish Mackerel",
    img: "mackerel",
    note: "Whole, iridescent",
    alt: "Fresh whole mackerel with iridescent skin",
    onBoard: true,
    sold: "lb",
    cuts: true,
    cook: ["raw", "fried"],
  },
  { id: "catfish", name: "Catfish", sold: "lb", cuts: true, cook: ["raw", "fried"] },
  { id: "lobster", name: "Lobster", sold: "each", cuts: false, cook: ["raw", "steamed"] },
  { id: "crab-sticks", name: "Crab Sticks", sold: "lb", cuts: false, cook: ["raw", "fried"] },
];

/** The catch board on the page renders exactly these, in this order. */
export const BOARD = CASE.filter((c) => c.onBoard);

/** The red band under the hero names the whole case. */
export const TICKER = [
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

/**
 * The two questions the counter asks about every fish.
 * Cutting is free at the counter, which is the shop's own line.
 */
export const CUTS = [
  { id: "whole", label: "Whole, as it is" },
  { id: "scaled", label: "Scaled" },
  { id: "scaled-gutted", label: "Scaled and gutted" },
  { id: "headed", label: "Head off, gutted" },
  { id: "butterflied", label: "Butterflied" },
  { id: "fillet-on", label: "Filleted, skin on" },
  { id: "fillet-off", label: "Filleted, skin off" },
];

export const COOK_LABEL: Record<Cook, string> = {
  raw: "Take it raw",
  fried: "Fry it",
  steamed: "Steam it",
};

/** Short form used on the slip line. */
export const COOK_SHORT: Record<Cook, string> = {
  raw: "on ice",
  fried: "fried",
  steamed: "steamed",
};

/** The hot side, out of the fry counter. Sold by the plate, no weight. */
export type HotItem = { id: string; name: string; note: string };
export const HOT: HotItem[] = [
  { id: "fried-fish-fries", name: "Fried fish and fries", note: "Cornmeal crisp, out fast" },
  { id: "whiting-sandwich", name: "Fried whiting sandwich", note: "The lunch line order" },
  { id: "fried-shrimp", name: "Fried shrimp", note: "Basket, hot" },
  { id: "fried-crab-sticks", name: "Fried crab sticks", note: "Basket, hot" },
  { id: "steamed-crab", name: "Steamed crab", note: "Seasoned, cracked at the counter" },
  { id: "steamed-shrimp", name: "Steamed shrimp", note: "Seasoned to order" },
  { id: "fries", name: "Fries", note: "On the side" },
];

/* ============================================================
   HOURS. Mon to Sat 8 AM to 7 PM, Sunday 8 AM to 4:30 PM.
   Open seven days, so no closed day is ever offered or greyed.
   ============================================================ */

/** day index 0 = Sunday, values are minutes from midnight */
export const OPEN: Record<number, [number, number]> = {
  0: [8 * 60, 16 * 60 + 30],
  1: [8 * 60, 19 * 60],
  2: [8 * 60, 19 * 60],
  3: [8 * 60, 19 * 60],
  4: [8 * 60, 19 * 60],
  5: [8 * 60, 19 * 60],
  6: [8 * 60, 19 * 60],
};

export const HOURS: [string, string][] = [
  ["Monday", "8 AM - 7 PM"],
  ["Tuesday", "8 AM - 7 PM"],
  ["Wednesday", "8 AM - 7 PM"],
  ["Thursday", "8 AM - 7 PM"],
  ["Friday", "8 AM - 7 PM"],
  ["Saturday", "8 AM - 7 PM"],
  ["Sunday", "8 AM - 4:30 PM"],
];

export function fmtTime(min: number) {
  let h = Math.floor(min / 60);
  const m = min % 60;
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}${m ? ":" + String(m).padStart(2, "0") : ""} ${ap}`;
}

/** The next few days, keyed YYYY-MM-DD in local time. */
export function pickupDays(n = 5) {
  const out: { key: string; label: string }[] = [];
  const now = new Date();
  for (let i = 0; i <= n; i++) {
    const x = new Date(now);
    x.setDate(now.getDate() + i);
    const key = `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(
      x.getDate()
    ).padStart(2, "0")}`;
    out.push({
      key,
      label:
        i === 0
          ? "Today"
          : i === 1
          ? "Tomorrow"
          : x.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
    });
  }
  return out;
}

/**
 * Twenty minute pickup windows inside the real hours, with a twenty minute
 * lead so nothing is offered that the counter cannot actually fill. The last
 * window is pulled back from closing so a Sunday never offers 4:30.
 */
export function slotsFor(key: string, lead = 20) {
  const d = new Date(key + "T12:00:00");
  const [open, close] = OPEN[d.getDay()];
  const now = new Date();
  const isToday = key === localKey(now);
  const earliest = isToday ? now.getHours() * 60 + now.getMinutes() + lead : open;
  const out: string[] = [];
  for (let m = open; m <= close - 20; m += 20) {
    if (m < earliest) continue;
    out.push(fmtTime(m));
  }
  return out;
}

export function localKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

export function prettyDay(key: string) {
  return new Date(key + "T12:00:00").toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

/* ---- phone, same behaviour across every build ---- */
export function formatPhone(input: string): string {
  const d = input.replace(/\D/g, "").replace(/^1(?=\d{10})/, "").slice(0, 10);
  if (d.length === 0) return "";
  if (d.length <= 3) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}
export const isPhoneComplete = (v: string) => v.replace(/\D/g, "").length === 10;

/** How an amount reads on the slip: 2 LB, 1½ LB, 2 DOZ, 1 EA */
export function amountLabel(n: number, sold: Sold) {
  if (sold === "lb") {
    const whole = Math.floor(n);
    const half = n - whole >= 0.5;
    const num = whole === 0 ? "½" : half ? `${whole}½` : `${whole}`;
    return `${num} lb`;
  }
  if (sold === "dozen") return n === 1 ? "1 doz" : `${n} doz`;
  return n === 1 ? "1" : `${n}`;
}

/** Step size on the scale: fish move in half pounds, everything else by one. */
export const stepFor = (sold: Sold) => (sold === "lb" ? 0.5 : 1);
export const startFor = (sold: Sold) => (sold === "lb" ? 1 : 1);
export const maxFor = (sold: Sold) => (sold === "lb" ? 10 : 6);

/** The line as the counter writes it. */
export function slipLine(name: string, amount: number, sold: Sold, cut: string | null, cook: Cook) {
  const parts = [`${amountLabel(amount, sold)} ${name}`];
  if (cut) parts.push(cut);
  parts.push(COOK_SHORT[cook]);
  return parts.join(" · ");
}

export const ORDER_EVENT = "redcrab:order";

/** Anything on the page can open the slip. */
export function openSlip() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(ORDER_EVENT));
}
