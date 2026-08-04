/**
 * PHONE DOCTRINE — one canonical shape for every phone number on this build.
 *
 * Display is ALWAYS `(973) 677-2125`. Never dashes-only, never dots, never bare
 * digits, never a visible `+1`. Links are ALWAYS built from E.164 digits, never
 * from the formatted string, because a `tel:` href carrying spaces and
 * parentheses is a coin flip on older Android dialers.
 *
 * Format for eyes, E.164 for links, both derived from the ONE constant below.
 */

/** The counter's real line. Digits only, in exactly one place. */
export const PHONE_DIGITS = "9736772125";

export function digitsOf(input: string): string {
  return input.replace(/\D+/g, "");
}

/** Reduce any US input to its 10 significant digits (tolerates a leading 1). */
export function nationalDigits(input: string): string {
  const d = digitsOf(input);
  if (d.length === 11 && d.startsWith("1")) return d.slice(1);
  return d.slice(0, 10);
}

/** The one display format: `(973) 677-2125`. */
export function formatPhone(input: string): string {
  const d = nationalDigits(input);
  if (d.length !== 10) return input;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

/**
 * Progressive mask for a live <input>. Formats only as far as the digits go, so
 * the caret never fights the user mid-entry.
 */
export function formatAsYouType(input: string): string {
  const d = nationalDigits(input);
  if (d.length === 0) return "";
  if (d.length <= 3) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6, 10)}`;
}

/** E.164, the only form that belongs inside a tel: or sms: href. */
export function e164(input: string, country = "1"): string {
  return `+${country}${nationalDigits(input)}`;
}

export function telHref(input: string): string {
  return `tel:${e164(input)}`;
}

/**
 * `sms:` with a prefilled body. The separator is the gotcha: iOS historically
 * wanted `&body=` after a recipient while Android wanted `?body=`. `?&body=` is
 * the belt-and-braces form both parse.
 */
export function smsHref(input: string, body?: string): string {
  const base = `sms:${e164(input)}`;
  return body ? `${base}?&body=${encodeURIComponent(body)}` : base;
}

export function isCompletePhone(input: string): boolean {
  return nationalDigits(input).length === 10;
}

/* ---- the derived trio every component imports ---- */

export const PHONE_DISPLAY = formatPhone(PHONE_DIGITS); // (973) 677-2125
export const PHONE_TEL = telHref(PHONE_DIGITS); // tel:+19736772125

/** What a first text to a fish counter should actually say. */
export const SMS_BODY =
  "Hi Red Crab & Fish — what's good on the ice today? I'd like to put in a pickup order: ";

export const PHONE_SMS = smsHref(PHONE_DIGITS, SMS_BODY);
