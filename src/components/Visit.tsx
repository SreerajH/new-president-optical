"use client";

import { useEffect, useState } from "react";
import { clinic } from "@/lib/clinic";

const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Visit() {
  const [todayIdx, setTodayIdx] = useState<number | null>(null);
  useEffect(() => {
    setTodayIdx(new Date().getDay());
  }, []);

  return (
    <section id="visit" className="bg-charcoal py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="text-paper">
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-marigold">
              Visit us
            </div>
            <h2 className="mt-2 font-display text-[34px] font-black uppercase leading-[1] tracking-[-0.01em] text-paper sm:text-[48px]">
              Drop in, pick a
              <br />
              frame, done.
            </h2>
            <p className="mt-4 max-w-md text-base text-paper/70">
              Aradhya Complex, on Vanivilas Road, right by National College. Easy parking, full
              wheelchair access.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-marigold">
                  Address
                </div>
                <p className="mt-2 text-sm leading-relaxed text-paper">
                  {clinic.address.line1}
                  <br />
                  {clinic.address.line2}
                  <br />
                  {clinic.address.city}, {clinic.address.state} {clinic.address.zip}
                </p>
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-marigold">
                  Hours
                </div>
                <ul className="mt-2 space-y-1 text-sm">
                  {clinic.hours.map((h, i) => {
                    const today = todayIdx !== null && dayNames[todayIdx] === h.day;
                    return (
                      <li
                        key={h.day}
                        className={`flex items-center justify-between gap-3 rounded px-2 py-0.5 ${
                          today ? "bg-marigold/20 text-paper" : "text-paper/80"
                        }`}
                      >
                        <span className={`w-10 font-mono text-xs ${today ? "font-bold text-marigold" : ""}`}>
                          {h.day}
                        </span>
                        <span className="tabular">
                          {h.open && h.close ? (
                            `${formatTime(h.open)} – ${formatTime(h.close)}`
                          ) : (
                            <span className="font-semibold text-marigold">Closed</span>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-marigold">
                  Accessibility
                </div>
                <ul className="mt-2 space-y-1 text-sm text-paper/80">
                  {clinic.accessibility.map((a) => (
                    <li key={a}>· {a}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-marigold">
                  Payments
                </div>
                <ul className="mt-2 space-y-1 text-sm text-paper/80">
                  {clinic.payments.map((p) => (
                    <li key={p}>· {p}</li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href={clinic.mapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-marigold px-6 py-3.5 text-sm font-bold text-charcoal shadow-lift transition hover:bg-marigold-deep hover:text-white"
            >
              Get directions
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
                <path d="M3 8h9m0 0L8.5 4.5M12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-paper/10 shadow-lift">
              <iframe
                src={clinic.mapsEmbed}
                width="100%"
                height="460"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${clinic.name} on Google Maps`}
                className="block"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-paper/60">
              {clinic.serviceOptions.map((o) => (
                <span
                  key={o}
                  className="rounded-full border border-paper/20 px-3 py-1 text-paper/80"
                >
                  {o}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function formatTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  const period = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}${m ? ":" + m.toString().padStart(2, "0") : ""} ${period}`;
}
