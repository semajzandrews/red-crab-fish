"use client";

/**
 * The one and only order affordance. It is a real button that opens the counter
 * slip, never a tel: link dressed up as ordering. The phone number always
 * stands beside it as its own honestly labelled action.
 */

import { openSlip } from "../lib/counter";

export default function OrderButton({
  children = "Order pickup",
  className = "btn btn-primary",
  style,
}: {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <button type="button" className={className} style={style} onClick={openSlip}>
      {children}
    </button>
  );
}
