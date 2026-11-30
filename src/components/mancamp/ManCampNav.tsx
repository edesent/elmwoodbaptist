"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type MouseEvent } from "react";
// To go back to the diamond from the original logo, swap the X picture below for
// <XDiamond className="w-16 h-auto" /> from "@/components/mancamp/Outdoor".

// seal: shows the red "WIN!" seal next to the link
const links = [
  { href: "/man-camp", label: "Home" },
  { href: "/man-camp/preachers", label: "Preachers" },
  { href: "/man-camp/schedule", label: "Schedule" },
  { href: "/man-camp/register", label: "Register" },
  { href: "/man-camp/photos", label: "Photos" },
  { href: "/man-camp/faq", label: "FAQ" },
  // Jumps straight to the Giveaways section on the home page.
  { href: "/man-camp#grand-prize", label: "Giveaways", seal: true },
];

const STARBURST =
  "50.0,0.0 58.0,9.8 69.1,3.8 72.8,15.9 85.4,14.6 84.1,27.2 96.2,30.9 90.2,42.0 100.0,50.0 90.2,58.0 96.2,69.1 84.1,72.8 85.4,85.4 72.8,84.1 69.1,96.2 58.0,90.2 50.0,100.0 42.0,90.2 30.9,96.2 27.2,84.1 14.6,85.4 15.9,72.8 3.8,69.1 9.8,58.0 0.0,50.0 9.8,42.0 3.8,30.9 15.9,27.2 14.6,14.6 27.2,15.9 30.9,3.8 42.0,9.8";

// A red starburst seal that says "WIN!", like a sale tag.
function WinSeal({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={`mc-seal ${className}`} aria-hidden="true">
      <polygon points={STARBURST} fill="var(--color-ember)" stroke="var(--color-parchment)" strokeWidth="3" />
      <circle cx="50" cy="50" r="35" fill="none" stroke="var(--color-parchment)" strokeWidth="2" strokeDasharray="3 3" />
      <text
        x="50"
        y="59"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-oswald), 'Arial Black', Arial, sans-serif" }}
        fontWeight="700"
        fontSize="25"
        fill="#ffffff"
      >
        WIN!
      </text>
    </svg>
  );
}

export default function ManCampNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const onHome = pathname === "/man-camp" || pathname === "/";

  // For a link to a spot on the home page (like Giveaways): if we are already on the
  // home page, scroll there smoothly without adding a "#" tag to the address, so a
  // refresh starts back at the top.
  const handleClick = (href: string) => (e: MouseEvent) => {
    setOpen(false);
    const hash = href.split("#")[1];
    if (!hash || !onHome) return;
    const target = document.getElementById(hash);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const isActive = (href: string) => {
    // A link to a spot on a page (like Giveaways) is never shown as the current page.
    if (href.includes("#")) return false;
    return href === "/man-camp" ? pathname === "/man-camp" || pathname === "/" : pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-pine border-b-4 border-ember">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/man-camp" className="flex items-center gap-3 shrink-0" onClick={() => setOpen(false)}>
          {/* The red X from the Man Camp X logo (the logo file itself). Its black outline is
              turned white so it shows on the dark green; the red stays the same. */}
          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <filter id="mc-x-white" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values="-0.3450 0.1853 0.1597 0 1  -1.3679 0.7346 0.6333 0 1  -1.3186 0.7081 0.6105 0 1  0.2615 -0.7296 -0.6819 0 1.09"
                result="recolored"
              />
              <feComposite in="recolored" in2="SourceGraphic" operator="in" />
            </filter>
          </svg>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/mancamp/man-camp-x-2.png"
            alt=""
            aria-hidden="true"
            className="h-12 w-auto"
            style={{ filter: "url(#mc-x-white)" }}
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-3xl font-bold tracking-[0.1em] text-parchment uppercase">
              Man Camp
            </span>
            <span className="font-display text-xs tracking-[0.3em] uppercase text-canvas/70 mt-1">
              Elmwood Baptist Church
            </span>
          </span>
        </Link>

        <nav className="hidden xl:flex items-center gap-8" aria-label="Man Camp">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={handleClick(l.href)}
              className={`relative font-display text-lg font-medium tracking-[0.12em] uppercase transition-colors border-b-2 pb-1 ${
                l.seal ? "mr-7" : ""
              } ${
                isActive(l.href)
                  ? "text-ember-light border-ember"
                  : "text-parchment border-transparent hover:text-ember-light"
              }`}
            >
              {l.label}
              {l.seal && <WinSeal className="absolute -top-6 -right-10 w-11 h-11" />}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="xl:hidden text-parchment p-2"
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
        <nav className="xl:hidden bg-pine border-t border-parchment/10 px-6 pb-6" aria-label="Man Camp mobile">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={handleClick(l.href)}
              className={`flex items-center gap-3 py-3 font-display text-xl uppercase tracking-[0.12em] border-b border-parchment/10 ${
                isActive(l.href) ? "text-ember-light" : "text-parchment"
              }`}
            >
              {l.label}
              {l.seal && <WinSeal className="w-11 h-11 -my-2" />}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
