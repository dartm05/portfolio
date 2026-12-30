/** Topographic contour lines that draw themselves under a title when its section is revealed. */
export function Contour({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`contour h-3 w-40 text-primary ${className}`}
      viewBox="0 0 160 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 8 Q20 1 40 7 T80 6 T120 5 T160 4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        pathLength="1"
      />
      <path
        d="M10 11 Q40 5 70 10 T130 9"
        stroke="#38BDF8"
        strokeWidth="1"
        strokeLinecap="round"
        pathLength="1"
      />
    </svg>
  );
}
