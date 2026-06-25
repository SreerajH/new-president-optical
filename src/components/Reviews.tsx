import { clinic } from "@/lib/clinic";

export default function Reviews() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-marigold-deep">
              From the floor
            </div>
            <h2 className="mt-2 font-display text-[34px] font-black uppercase leading-[1] tracking-[-0.01em] text-charcoal sm:text-[44px]">
              What people say.
            </h2>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-line bg-stone px-4 py-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg key={i} viewBox="0 0 16 16" width="14" height="14" aria-hidden>
                  <path
                    d="M8 1.6l1.96 3.97 4.38.64-3.17 3.09.75 4.36L8 11.6l-3.92 2.06.75-4.36L1.66 6.21l4.38-.64L8 1.6z"
                    fill="#F4A11C"
                  />
                </svg>
              ))}
            </div>
            <span className="font-display text-sm font-extrabold text-charcoal tabular">
              {clinic.rating.score}
            </span>
            <span className="text-xs text-slate">· {clinic.rating.count} reviews</span>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {clinic.reviews.map((r, i) => (
            <article
              key={i}
              className="group relative flex flex-col rounded-2xl border border-charcoal/10 bg-paper p-6 transition hover:border-marigold hover:shadow-card"
            >
              <div className="flex">
                {[...Array(r.stars)].map((_, j) => (
                  <svg key={j} viewBox="0 0 16 16" width="13" height="13" aria-hidden>
                    <path
                      d="M8 1.6l1.96 3.97 4.38.64-3.17 3.09.75 4.36L8 11.6l-3.92 2.06.75-4.36L1.66 6.21l4.38-.64L8 1.6z"
                      fill="#F4A11C"
                    />
                  </svg>
                ))}
              </div>
              <blockquote className="mt-4 font-display text-[19px] font-bold leading-[1.3] text-charcoal">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <div className="mt-auto pt-6 text-sm">
                <div className="font-semibold text-charcoal">{r.name}</div>
                <div className="text-xs text-slate">Google review</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
