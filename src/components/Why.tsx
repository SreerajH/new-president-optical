import Stopwatch from "./Stopwatch";

const items = [
  {
    big: "10",
    unit: "min",
    title: "Specs in ten minutes",
    detail: "Lenses cut, fitted, and handed back while you wait. Walk-in friendly.",
  },
  {
    big: "20+",
    unit: "yrs",
    title: "Trusted in Basavanagudi",
    detail: "Loyal customers for over two decades. Recently renovated, same team.",
  },
  {
    big: "★ 4.8",
    unit: "",
    title: "233 Google reviews",
    detail: "Praised for speed, knowledge of frames, and a pleasant ambience.",
  },
  {
    big: "All",
    unit: "powers",
    title: "Single-vision, bifocal, progressive",
    detail: "Sunglass powers, anti-glare, blue-cut, photochromic — all on the menu.",
  },
];

export default function Why() {
  return (
    <section id="why" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-marigold-deep">
              Why people come back
            </div>
            <h2 className="mt-2 font-display text-[34px] font-black uppercase leading-[1] tracking-[-0.01em] text-charcoal sm:text-[48px]">
              Speed. Selection.
              <br />
              Pleasant store.
            </h2>
          </div>
          <p className="text-base text-slate sm:text-lg">
            We are not a slow, paperwork optician. Powers tested, frames sorted, lenses fitted —
            most prescriptions handed over the same visit.
          </p>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div
              key={it.title}
              className="group relative overflow-hidden rounded-2xl border border-charcoal/10 bg-stone p-6 transition hover:border-marigold hover:bg-paper hover:shadow-card"
            >
              <div className="flex items-baseline gap-1">
                <div className="font-display text-[56px] font-black leading-none text-charcoal tabular">
                  {it.big}
                </div>
                {it.unit && (
                  <div className="font-display text-sm font-bold uppercase tracking-[0.16em] text-marigold-deep">
                    {it.unit}
                  </div>
                )}
              </div>
              <div className="mt-1 h-[3px] w-10 bg-marigold transition-all group-hover:w-16" />
              <h3 className="mt-4 font-display text-base font-extrabold uppercase tracking-[0.04em] text-charcoal">
                {it.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">{it.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3 rounded-2xl border border-marigold/40 bg-marigold-soft/50 px-5 py-4 text-sm text-charcoal">
          <Stopwatch size={36} showLabel={false} />
          <span className="font-semibold">Express service:</span>
          <span className="text-slate">
            most single-vision powers ready in about 10 minutes. Progressives and special coatings
            take longer — ask in store.
          </span>
        </div>
      </div>
    </section>
  );
}
