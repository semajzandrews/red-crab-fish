"use client";

import { useEffect, useRef } from "react";

/** A small red ring that follows the pointer. Fine-pointer only, reduced-motion safe. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    const ring = ref.current;
    if (!ring) return;

    let x = -100;
    let y = -100;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    const loop = () => {
      ring.style.transform = `translate(${x - 13}px, ${y - 13}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div className="cursor-ring" ref={ref} aria-hidden />;
}
