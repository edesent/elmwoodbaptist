"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryPhoto = { src: string; alt: string };

// A grid of photos. Clicking a photo opens it large in a popup on the same page,
// with arrows to step through the rest. Close with the X, the Esc key, or by
// clicking the dark area around the photo. On phones, swipe left or right.
export default function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + photos.length) % photos.length)),
    [photos.length]
  );
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % photos.length)),
    [photos.length]
  );

  // Keyboard controls and stop the page behind from scrolling while the popup is open.
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = oldOverflow;
    };
  }, [index, close, prev, next]);

  const current = index === null ? null : photos[index];

  return (
    <>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {photos.map((p, i) => (
          <a
            key={p.src}
            href={p.src}
            onClick={(e) => {
              e.preventDefault();
              setIndex(i);
            }}
            className="block bg-canvas p-3 rounded-sm shadow-lg border-2 border-bark/15 hover:border-ember hover:shadow-2xl transition-all cursor-zoom-in"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt={p.alt} className="w-full h-72 object-cover rounded-sm" loading="lazy" />
          </a>
        ))}
      </div>

      {current && index !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={close}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            if (dx > 50) prev();
            else if (dx < -50) next();
            touchStartX.current = null;
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.src}
            alt={current.alt}
            className="max-w-[92vw] max-h-[82vh] object-contain rounded-sm shadow-2xl border-4 border-canvas"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Close */}
          <button
            type="button"
            onClick={close}
            aria-label="Close photo"
            className="absolute top-4 right-4 w-14 h-14 rounded-full bg-ember text-parchment flex items-center justify-center shadow-lg hover:bg-ember-light"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="square" />
            </svg>
          </button>

          {/* Previous */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous photo"
            className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-pine/80 border-2 border-parchment/40 text-parchment flex items-center justify-center hover:bg-ember"
          >
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M15 5l-7 7 7 7" strokeLinecap="square" />
            </svg>
          </button>

          {/* Next */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next photo"
            className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-pine/80 border-2 border-parchment/40 text-parchment flex items-center justify-center hover:bg-ember"
          >
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M9 5l7 7-7 7" strokeLinecap="square" />
            </svg>
          </button>

          {/* Counter */}
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 font-display text-lg uppercase tracking-[0.2em] text-parchment bg-pine/80 px-5 py-2 rounded-sm">
            {index + 1} of {photos.length}
          </p>
        </div>
      )}
    </>
  );
}
