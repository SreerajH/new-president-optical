type Props = {
  size?: number;
  className?: string;
  showLabel?: boolean;
  delay?: number;
};

export default function Stopwatch({
  size = 320,
  className = "",
  showLabel = true,
  delay = 0,
}: Props) {
  const stroke = 6;
  const r = 50 - stroke / 2;
  const circ = 2 * Math.PI * r;

  return (
    <div
      className={`relative inline-block ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        aria-hidden="true"
        className="block"
      >
        <circle cx="50" cy="50" r={r} fill="#FBFAF7" stroke="#1C1B1A" strokeWidth="1.2" />
        {[...Array(12)].map((_, i) => {
          const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
          const inner = i % 3 === 0 ? 38 : 42;
          const outer = 46;
          const x1 = 50 + Math.cos(a) * inner;
          const y1 = 50 + Math.sin(a) * inner;
          const x2 = 50 + Math.cos(a) * outer;
          const y2 = 50 + Math.sin(a) * outer;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#1C1B1A"
              strokeWidth={i % 3 === 0 ? 1.6 : 0.8}
              strokeLinecap="round"
            />
          );
        })}
        <rect x="44" y="6" width="12" height="3.5" rx="1.2" fill="#1C1B1A" />
        <rect x="48.5" y="3" width="3" height="4" rx="0.8" fill="#1C1B1A" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#F4A11C"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ}
          transform="rotate(-90 50 50)"
          className="animate-sweep motion-reduce:[stroke-dashoffset:0]"
          style={
            {
              "--len": circ,
              animationDelay: `${delay}ms`,
            } as React.CSSProperties
          }
        />
        <circle cx="50" cy="50" r="2" fill="#1C1B1A" />
      </svg>
      {showLabel && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <div
            className="font-display font-black leading-none text-charcoal tabular animate-snapin opacity-0"
            style={{ fontSize: size * 0.34, animationDelay: `${delay + 700}ms` }}
          >
            10
          </div>
          <div
            className="mt-1 font-display font-bold uppercase tracking-[0.18em] text-charcoal animate-snapin opacity-0"
            style={{ fontSize: size * 0.07, animationDelay: `${delay + 850}ms` }}
          >
            min
          </div>
        </div>
      )}
    </div>
  );
}
