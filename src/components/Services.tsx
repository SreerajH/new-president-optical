import { clinic } from "@/lib/clinic";

const icons: Record<string, React.ReactNode> = {
  "Eye testing": (
    <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden>
      <ellipse cx="16" cy="16" rx="12" ry="7.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="16" cy="16" r="3.5" fill="currentColor" />
    </svg>
  ),
  "Frame selection": (
    <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden>
      <circle cx="9" cy="18" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="23" cy="18" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M14 17h4M3 14l4 2M29 14l-4 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  "Lens fitting": (
    <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden>
      <circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 16l3 3 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  ),
  Sunglasses: (
    <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden>
      <path d="M3 12h26" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M5 12c0 5 3 8 7 8s5-3 5-6M27 12c0 5-3 8-7 8s-5-3-5-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  "Delivery & pickup": (
    <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden>
      <rect x="3" y="10" width="16" height="12" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M19 14h6l4 4v4h-10z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="10" cy="24" r="2.2" fill="currentColor" />
      <circle cx="23" cy="24" r="2.2" fill="currentColor" />
    </svg>
  ),
};

export default function Services() {
  return (
    <section id="service" className="bg-stone py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-marigold-deep">
              Services
            </div>
            <h2 className="mt-2 font-display text-[34px] font-black uppercase leading-[1] tracking-[-0.01em] text-charcoal sm:text-[44px]">
              All sorted under one roof.
            </h2>
            <p className="mt-4 max-w-sm text-base text-slate">
              From the first eye-test to fitting and final pickup, the whole thing happens in the
              same store. No referrals, no waiting on a lab.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {clinic.services.map((s) => (
              <div
                key={s.title}
                className="group relative flex gap-4 rounded-2xl border border-charcoal/10 bg-paper p-5 transition hover:border-marigold hover:shadow-card"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-marigold-soft text-charcoal transition group-hover:bg-marigold">
                  {icons[s.title]}
                </div>
                <div>
                  <h3 className="font-display text-base font-extrabold uppercase tracking-[0.04em] text-charcoal">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate">{s.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
