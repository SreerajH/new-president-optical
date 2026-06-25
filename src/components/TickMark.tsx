export default function TickMark({ size = 18 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      className="inline-block align-[-2px]"
    >
      <circle cx="12" cy="12" r="10.5" fill="none" stroke="#1C1B1A" strokeWidth="1.4" />
      <line x1="12" y1="3" x2="12" y2="6" stroke="#1C1B1A" strokeWidth="1.4" strokeLinecap="round" />
      <line
        x1="12"
        y1="12"
        x2="18"
        y2="12"
        stroke="#F4A11C"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <line
        x1="12"
        y1="12"
        x2="12"
        y2="7"
        stroke="#1C1B1A"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="1" fill="#1C1B1A" />
    </svg>
  );
}
