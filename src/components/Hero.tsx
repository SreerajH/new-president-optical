import { clinic } from "@/lib/clinic";
import Stopwatch from "./Stopwatch";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-paper pt-6 pb-20 sm:pt-12 sm:pb-28">
      <div className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-marigold-soft/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-[-10%] h-[300px] w-[300px] rounded-full bg-stone blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-paper px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal/80">
            <span className="h-1.5 w-1.5 animate-tickpulse rounded-full bg-marigold" />
            Express optician · Basavanagudi
          </div>

          <h1 className="font-display text-[44px] font-black uppercase leading-[0.92] tracking-[-0.01em] text-charcoal sm:text-[64px] lg:text-[80px]">
            Prescription
            <br />
            glasses.
            <br />
            <span className="relative inline-block">
              Ready in
              <span className="ml-3 inline-flex items-baseline">
                <span className="relative text-marigold">
                  10
                  <span className="absolute -bottom-1 left-0 right-0 h-[6px] bg-marigold/40" />
                </span>
                <span className="ml-2 text-charcoal">minutes.</span>
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-slate sm:text-lg">
            Big branded inventory. Fast, accurate eye testing. Walk in, pick a frame, walk out
            sorted. Near National College, Basavanagudi for over twenty years.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={clinic.whatsapp.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-marigold px-6 py-3.5 text-sm font-bold text-charcoal shadow-lift transition hover:bg-marigold-deep hover:text-white"
            >
              <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden>
                <path
                  fill="currentColor"
                  d="M8 .8a7.2 7.2 0 0 0-6.1 11l-1 3.7 3.8-1A7.2 7.2 0 1 0 8 .8zm4.1 10c-.2.5-1 1-1.5 1.1-.4.1-.9.1-1.5-.1-.3-.1-.8-.3-1.4-.6-2.5-1.1-4.1-3.6-4.2-3.7-.1-.2-1-1.3-1-2.5s.6-1.8.8-2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.4l.8 2c.1.2 0 .3 0 .5 0 .1-.2.3-.3.5l-.3.3c-.1.1-.2.2-.1.5.2.3.7 1.1 1.4 1.8.9.8 1.7 1 1.9 1.1.2.1.4.1.5 0 .1-.1.6-.7.8-.9.2-.2.3-.2.5-.1.2.1 1.4.7 1.7.8.3.1.4.2.5.3 0 .2 0 .7-.2 1.1z"
                />
              </svg>
              WhatsApp us
            </a>
            <a
              href={`tel:${clinic.phones.mobile}`}
              className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-sm font-bold text-paper shadow-lift transition hover:bg-charcoal/90"
            >
              <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden>
                <path
                  fill="currentColor"
                  d="M3 4.2c0-.7.5-1.2 1.2-1.2h1.6c.5 0 1 .4 1.1.9l.6 2.4c.1.5-.1 1-.5 1.2L6 8.1c.9 1.6 2.3 3 3.9 3.9l.6-1c.3-.4.8-.6 1.2-.5l2.4.6c.5.1.9.6.9 1.1v1.6c0 .7-.5 1.2-1.2 1.2C7.6 15 1 8.4 1 4.2"
                />
              </svg>
              Call {clinic.phones.mobileDisplay}
            </a>
            <a
              href={clinic.mapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal bg-paper px-6 py-3 text-sm font-bold text-charcoal transition hover:bg-stone"
            >
              Get directions
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <div className="flex items-center gap-2">
              <Stars score={clinic.rating.score} />
              <span className="font-display font-extrabold text-charcoal tabular">
                {clinic.rating.score}
              </span>
              <span className="text-slate">/ {clinic.rating.count} reviews</span>
            </div>
            <span className="hidden text-charcoal/20 sm:inline">·</span>
            <span className="text-slate">
              <strong className="font-display font-extrabold text-charcoal">20+ yrs</strong>{" "}
              in Basavanagudi
            </span>
            <span className="hidden text-charcoal/20 sm:inline">·</span>
            <span className="text-slate">ADIDAS · CR7 · Ralph Lauren · Emporio Armani</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
          <div className="relative aspect-square w-full">
            <div className="absolute inset-0 grid place-items-center">
              <Stopwatch size={420} />
            </div>
            <div className="pointer-events-none absolute -left-2 top-6 rounded-full bg-charcoal px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-marigold animate-rise opacity-0" style={{ animationDelay: "1100ms" }}>
              Express service
            </div>
            <div className="pointer-events-none absolute -right-2 bottom-10 rounded-full bg-marigold px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-charcoal animate-rise opacity-0" style={{ animationDelay: "1300ms" }}>
              Eye test + lens fit
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stars({ score }: { score: number }) {
  const full = Math.floor(score);
  return (
    <div className="flex">
      {[...Array(5)].map((_, i) => (
        <svg key={i} viewBox="0 0 16 16" width="14" height="14" aria-hidden>
          <path
            d="M8 1.6l1.96 3.97 4.38.64-3.17 3.09.75 4.36L8 11.6l-3.92 2.06.75-4.36L1.66 6.21l4.38-.64L8 1.6z"
            fill={i < full ? "#F4A11C" : "#E4DFD5"}
          />
        </svg>
      ))}
    </div>
  );
}
