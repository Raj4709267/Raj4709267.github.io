type CrestProps = { className?: string };

/**
 * A monogram crest — shield, quill-cross, and the initials RKM.
 * Drawn as thin gold linework so it reads heraldic, not cartoonish.
 */
export default function Crest({ className = "" }: CrestProps) {
  return (
    <svg
      viewBox="0 0 120 140"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M60 6 108 22v52c0 30-22 51-48 60C34 125 12 104 12 74V22Z" opacity="0.55" />
      <path d="M60 14 100 27v46c0 26-18 44-40 52C38 117 20 99 20 73V27Z" opacity="0.85" />
      <path d="M40 46 80 92M80 46 40 92" opacity="0.28" />
      <circle cx="60" cy="69" r="17" opacity="0.35" />
      <path d="M60 52v34M43 69h34" opacity="0.2" />
      <text
        x="60"
        y="76"
        textAnchor="middle"
        stroke="none"
        fill="currentColor"
        fontSize="19"
        fontFamily="var(--font-title)"
        letterSpacing="1"
      >
        RM
      </text>
      <path d="M46 108h28" opacity="0.5" />
    </svg>
  );
}
