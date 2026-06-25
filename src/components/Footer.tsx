import { clinic } from "@/lib/clinic";
import Stopwatch from "./Stopwatch";

export default function Footer() {
  return (
    <footer className="bg-charcoal pt-16 pb-10 text-paper/70">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Stopwatch size={42} showLabel={false} />
              <div>
                <div className="font-display text-lg font-extrabold uppercase tracking-[0.04em] text-paper">
                  New President Optical
                </div>
                <div className="text-xs text-paper/50">House · Since long before SEO</div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              Express optician in Basavanagudi. Prescription glasses ready in about 10 minutes.
              Top brands, eye testing, and a recently renovated store.
            </p>
          </div>

          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-marigold">
              Visit
            </div>
            <p className="mt-3 text-sm leading-relaxed">
              {clinic.address.line1}
              <br />
              {clinic.address.line2}
              <br />
              {clinic.address.city} {clinic.address.zip}
            </p>
            <div className="mt-4 text-sm leading-relaxed tabular">
              <a href={`tel:${clinic.phones.mobile}`} className="block font-semibold text-paper transition hover:text-marigold">
                {clinic.phones.mobileDisplay}
              </a>
              <a href={`tel:${clinic.phones.mobile2}`} className="block font-semibold text-paper transition hover:text-marigold">
                {clinic.phones.mobile2Display}
              </a>
              <a href={`tel:${clinic.phones.landline}`} className="block text-paper/60 transition hover:text-marigold">
                {clinic.phones.landlineDisplay}
              </a>
            </div>
          </div>

          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-marigold">
              Hours
            </div>
            <p className="mt-3 text-sm leading-relaxed">
              Mon – Sat
              <br />
              10:00 am – 8:30 pm
              <br />
              <span className="text-marigold">Sun · Closed</span>
            </p>
          </div>

          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-marigold">
              Jump to
            </div>
            <ul className="mt-3 space-y-1.5 text-sm">
              <li><a className="transition hover:text-marigold" href="#brands">Brands</a></li>
              <li><a className="transition hover:text-marigold" href="#why">Why us</a></li>
              <li><a className="transition hover:text-marigold" href="#service">Services</a></li>
              <li><a className="transition hover:text-marigold" href="#visit">Visit</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-paper/10 pt-6 text-xs text-paper/50 sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} New President Optical House. All rights reserved.</div>
          <div>Basavanagudi, Bengaluru · Brand names belong to their respective owners.</div>
        </div>
      </div>
    </footer>
  );
}
