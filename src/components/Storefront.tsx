import Image from "next/image";
import { existsSync } from "fs";
import { join } from "path";

export default function Storefront() {
  const dir = join(process.cwd(), "public", "images");
  const candidates = ["storefront.jpg", "storefront.png", "storefront.jpeg", "storefront.webp"];
  const found = candidates.find((f) => existsSync(join(dir, f)));
  const hasImage = Boolean(found);
  const imgSrc = `/images/${found ?? "storefront.jpg"}`;

  return (
    <section className="relative bg-paper py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div className="relative overflow-hidden rounded-2xl border border-charcoal/10 bg-stone shadow-card">
            <div className="relative aspect-[4/3] w-full sm:aspect-[16/10]">
              {hasImage ? (
                <Image
                  src={imgSrc}
                  alt="New President Optical House storefront on Vanivilas Road, Basavanagudi"
                  fill
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="object-cover"
                  priority={false}
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center">
                  <div className="text-center">
                    <div className="font-display text-xs font-bold uppercase tracking-[0.22em] text-slate">
                      Storefront photo
                    </div>
                    <div className="mt-2 text-xs text-slate/70">
                      Drop into public/images/storefront.jpg
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-charcoal/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-marigold backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-marigold" />
              Vanivilas Rd · Basavanagudi
            </div>
          </div>

          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-marigold-deep">
              The store
            </div>
            <h2 className="mt-2 font-display text-[28px] font-black uppercase leading-[1.05] tracking-[-0.01em] text-charcoal sm:text-[36px]">
              Recently renovated.
              <br />
              Right on Vanivilas Road.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate">
              The red Kannada signage you remember, refreshed. Air-conditioned floor, big mirrored
              frame walls, fitting bays at the back. Eye-test rooms upstairs.
            </p>
            <ul className="mt-6 grid gap-2 text-sm text-slate">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-marigold" />
                Walk-ins welcome — no appointment needed
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-marigold" />
                Wheelchair-accessible parking and entrance
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-marigold" />
                Cards, UPI, NFC mobile payments accepted
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
