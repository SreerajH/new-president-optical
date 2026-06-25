"use client";

import { useEffect, useState } from "react";
import { clinic } from "@/lib/clinic";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-paper/95 backdrop-blur shadow-nav"
          : "bg-paper/0"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-charcoal text-marigold">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
              <ellipse cx="12" cy="12" rx="8" ry="5.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="12" cy="12" r="2.2" fill="currentColor" />
            </svg>
          </span>
          <span className="font-display text-[15px] font-extrabold uppercase tracking-[0.06em] text-charcoal sm:text-base">
            New President <span className="text-slate font-bold">Optical</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {[
            { href: "#brands", label: "Brands" },
            { href: "#why", label: "Why us" },
            { href: "#service", label: "Service" },
            { href: "#visit", label: "Visit" },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-charcoal/80 transition hover:text-charcoal"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${clinic.phones.mobile}`}
            className="hidden items-center gap-1.5 rounded-full border-2 border-charcoal px-3.5 py-1.5 text-sm font-bold text-charcoal transition hover:bg-charcoal hover:text-paper sm:inline-flex"
          >
            <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden>
              <path
                d="M3 4.2c0-.7.5-1.2 1.2-1.2h1.6c.5 0 1 .4 1.1.9l.6 2.4c.1.5-.1 1-.5 1.2L6 8.1c.9 1.6 2.3 3 3.9 3.9l.6-1c.3-.4.8-.6 1.2-.5l2.4.6c.5.1.9.6.9 1.1v1.6c0 .7-.5 1.2-1.2 1.2C7.6 15 1 8.4 1 4.2"
                fill="currentColor"
                transform="translate(0.5 -0.5)"
              />
            </svg>
            Call
          </a>
          <a
            href={clinic.whatsapp.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-marigold px-4 py-2 text-sm font-bold text-charcoal shadow-lift transition hover:bg-marigold-deep hover:text-white"
          >
            WhatsApp us
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
              <path
                d="M3 8h9m0 0L8.5 4.5M12 8l-3.5 3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
