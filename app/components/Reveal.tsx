"use client";

import { useEffect } from "react";

/**
 * Arms scroll-reveals only when the tab is actually visible (never strands
 * content at opacity 0 in a backgrounded preview tab), and force-reveals
 * everything after 2.5s as a belt-and-suspenders safety net. Content is
 * visible by default in CSS; this only adds the entrance motion.
 */
export default function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (document.visibilityState === "visible" && !reduce) {
      // stagger by document order for a gentle cascade
      document.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
        if (!el.style.getPropertyValue("--d")) {
          el.style.setProperty("--d", `${Math.min(i * 45, 360)}ms`);
        }
      });
      root.classList.add("reveal-armed");
    }

    const done = window.setTimeout(() => root.classList.add("reveal-done"), 2500);
    return () => window.clearTimeout(done);
  }, []);

  return null;
}
