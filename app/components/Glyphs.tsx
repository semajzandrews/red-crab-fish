/* Bespoke per-brand vector marks. Hand-drawn, single source of truth.
   A crab claw and a fish, drawn to feel hand-cut, not icon-library. */

export function CrabMark({ size = 26, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* body */}
      <ellipse cx="24" cy="28" rx="11" ry="7.5" fill="currentColor" />
      {/* eyes */}
      <circle cx="20" cy="22.5" r="1.7" fill="currentColor" />
      <circle cx="28" cy="22.5" r="1.7" fill="currentColor" />
      <path d="M20 22.5v-4M28 22.5v-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      {/* claws */}
      <path d="M13 26c-5-1-8 1-10 4 2 .5 3 1.5 3.5 3 2-2 5-2 7-1" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M35 26c5-1 8 1 10 4-2 .5-3 1.5-3.5 3-2-2-5-2-7-1" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* legs */}
      <path d="M15 31c-3 1-5 3-6 5M16 33c-2 2-3 4-3 6M32 33c2 2 3 4 3 6M33 31c3 1 5 3 6 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function FishMark({ size = 26, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 24c5-8 14-12 22-12 6 0 11 2 14 5l-4 7 4 7c-3 3-8 5-14 5C14 36 5 32 6 24Z"
        fill="currentColor"
      />
      <circle cx="16" cy="22" r="2.2" fill="var(--deep)" />
      <path d="M28 18c3 2 4 4 4 6s-1 4-4 6" stroke="var(--deep)" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.5" />
    </svg>
  );
}
