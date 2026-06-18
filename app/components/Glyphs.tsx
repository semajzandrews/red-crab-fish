/** Custom per-brand marks: a crab and a fish, drawn for Red Crab & Fish. */

export function CrabMark({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <ellipse cx="12" cy="13.4" rx="5" ry="3.6" fill="currentColor" />
      <circle cx="10" cy="12.6" r="0.9" fill="#fff" />
      <circle cx="14" cy="12.6" r="0.9" fill="#fff" />
      <path d="M7.4 11.6C5 11 3.4 9.2 3 7.2c1.7.8 2.5 1.2 3.9 1.4M4.4 13.2c-1 .5-1.8 1.4-2 2.6M6 15c-.9.8-1.4 1.9-1.4 3.2"
        stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M16.6 11.6C19 11 20.6 9.2 21 7.2c-1.7.8-2.5 1.2-3.9 1.4M19.6 13.2c1 .5 1.8 1.4 2 2.6M18 15c.9.8 1.4 1.9 1.4 3.2"
        stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M9 16.4c-.5 1-1.2 1.7-2.2 2.2M15 16.4c.5 1 1.2 1.7 2.2 2.2"
        stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function FishMark({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M3 12c2.6-3.6 6.4-5.4 10-5.4 2.7 0 5 1 6.4 2.6-1.4 1.6-3.7 2.6-6.4 2.6"
        fill="currentColor" opacity="0.18" />
      <path d="M3 12c2.6 3.6 6.4 5.4 10 5.4 4 0 7-2.4 8-5.4-1-3-4-5.4-8-5.4C9.4 6.6 5.6 8.4 3 12Z"
        fill="currentColor" />
      <path d="M21 12c.9.5 1.6 1.3 2 2.4-1.3-.2-2.3-.6-3-1.2M21 12c.9-.5 1.6-1.3 2-2.4-1.3.2-2.3.6-3 1.2"
        stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8.6" cy="10.8" r="1.1" fill="#fff" />
    </svg>
  );
}
