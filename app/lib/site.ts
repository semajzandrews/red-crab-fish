import { formatPhone, telHref, smsHref } from "./phone";

/**
 * ONE digits-only source of truth. The number was previously re-declared in
 * page.tsx, Nav.tsx and CounterSlip.tsx, which is exactly how a display string
 * and a dialed string drift apart.
 */
const PHONE = "9736772125";

/** A seafood counter takes plenty of orders by text — market price questions especially. */
export const SMS_BODY =
  "Hi Red Crab — what's fresh today, and can I put in an order for pickup? ";

export const site = {
  phone: formatPhone(PHONE), // "(973) 677-2125"
  phoneHref: telHref(PHONE), // "tel:+19736772125"
  smsHref: smsHref(PHONE, SMS_BODY),
  smsBody: SMS_BODY,
};
