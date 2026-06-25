import { clinic } from "@/lib/clinic";

const brandStyles: Record<string, { label: string; font: string; tracking?: string; weight?: string; transform?: string }> = {
  ADIDAS: { label: "adidas", font: "font-display", weight: "font-black", tracking: "tracking-[-0.03em]" },
  CR7: { label: "CR7", font: "font-display", weight: "font-black", tracking: "tracking-[0.04em]" },
  "Ralph Lauren": { label: "Ralph Lauren", font: "font-display", weight: "font-bold", tracking: "tracking-[0.18em]", transform: "uppercase" },
  "Emporio Armani": { label: "EMPORIO ARMANI", font: "font-display", weight: "font-extrabold", tracking: "tracking-[0.22em]" },
  Vogue: { label: "VOGUE", font: "font-display", weight: "font-black", tracking: "tracking-[0.32em]" },
  Oakley: { label: "OAKLEY", font: "font-display", weight: "font-black", tracking: "tracking-[0.14em]" },
};

export default function BrandWall() {
  const row = [...clinic.brands, ...clinic.brands, ...clinic.brands];
  return (
    <section id="brands" className="border-y border-line bg-stone py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-marigold-deep">
              On the wall
            </div>
            <h2 className="mt-2 font-display text-[34px] font-black uppercase leading-[1] tracking-[-0.01em] text-charcoal sm:text-[44px]">
              Brands you actually want.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate">
            Six houses you came here for. And many more in-store — Vogue, Oakley, Ray-Ban, plus
            value lines for everyday wear.
          </p>
        </div>
      </div>

      <div className="relative mt-10 overflow-hidden">
        <div className="absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-stone to-transparent" />
        <div className="absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-stone to-transparent" />
        <div className="flex w-[300%] animate-marquee gap-3 motion-reduce:animate-none motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center">
          {row.map((brand, i) => {
            const s = brandStyles[brand] ?? { label: brand, font: "font-display", weight: "font-bold" };
            return (
              <div
                key={`${brand}-${i}`}
                className="group flex h-24 min-w-[240px] flex-1 items-center justify-center rounded-2xl border border-charcoal/10 bg-paper px-8 transition hover:border-marigold hover:shadow-card"
              >
                <span
                  className={`${s.font} ${s.weight} ${s.tracking ?? ""} ${s.transform ?? ""} text-[26px] text-charcoal transition group-hover:text-marigold-deep`}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl px-5 sm:px-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-charcoal/5 px-4 py-1.5 text-xs font-medium text-charcoal/70">
          <span className="h-1 w-1 rounded-full bg-marigold" />
          and many more in-store
        </div>
      </div>
    </section>
  );
}
