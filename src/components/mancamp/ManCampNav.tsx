"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { XDiamond } from "@/components/mancamp/Outdoor";

const links = [
  { href: "/man-camp", label: "Home" },
  { href: "/man-camp/preachers", label: "Preachers" },
  // Jumps straight to the Giveaways section on the home page.
  { href: "/man-camp#grand-prize", label: "Giveaways" },
  { href: "/man-camp/schedule", label: "Schedule" },
  { href: "/man-camp/register", label: "Register" },
  { href: "/man-camp/photos", label: "Photos" },
  { href: "/man-camp/faq", label: "FAQ" },
];

export default function ManCampNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    // A link to a spot on a page (like Giveaways) is never shown as the current page.
    if (href.includes("#")) return false;
    return href === "/man-camp" ? pathname === "/man-camp" || pathname === "/" : pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-pine border-b-4 border-ember">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/man-camp" className="flex items-center gap-3 shrink-0" onClick={() => setOpen(false)}>
          <XDiamond className="w-16 h-auto" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-3xl font-bold tracking-[0.1em] text-parchment uppercase">
              Man Camp
            </span>
            <span className="font-display text-xs tracking-[0.3em] uppercase text-canvas/70 mt-1">
              Elmwood Baptist Church
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Man Camp">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`font-display text-lg font-medium tracking-[0.12em] uppercase transition-colors border-b-2 pb-1 ${
                isActive(l.href)
                  ? "text-ember-light border-ember"
                  : "text-parchment border-transparent hover:text-ember-light"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="lg:hidden text-parchment p-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="square" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="square" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="lg:hidden bg-pine border-t border-parchment/10 px-6 pb-6" aria-label="Man Camp mobile">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`block py-3 font-display text-xl uppercase tracking-[0.12em] border-b border-parchment/10 ${
                isActive(l.href) ? "text-ember-light" : "text-parchment"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
