import type { CSSProperties } from "react";
import { LOGO_LIGHT, LOGO_RECOLOR } from "@/components/mancamp/brand";

// Turns a logo with black lettering on a white background into one that fits a dark
// background: white becomes see through, black becomes light, and the red stays red.
const RECOLOR_MATRIX =
  "-0.3834 0.1874 0.1960 0 0.9176  -1.3832 0.6760 0.7072 0 0.9216  -1.4058 0.6870 0.7187 0 0.9255  0.4322 -0.7819 -0.8003 0 1.0900";

// The Man Camp logo for dark backgrounds.
//   shadow: an optional drop shadow, e.g. "drop-shadow(0 6px 18px rgba(0,0,0,0.55))"
export default function ManCampLogo({
  alt,
  className = "",
  shadow,
}: {
  alt: string;
  className?: string;
  shadow?: string;
}) {
  const filters = [LOGO_RECOLOR ? "url(#mc-logo-light)" : "", shadow ?? ""].filter(Boolean).join(" ");
  const style: CSSProperties | undefined = filters ? { filter: filters } : undefined;

  return (
    <>
      {LOGO_RECOLOR && (
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <filter id="mc-logo-light" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values={RECOLOR_MATRIX} result="recolored" />
            {/* Keep only what is inside the picture itself, so no thin line shows at its edges. */}
            <feComposite in="recolored" in2="SourceGraphic" operator="in" />
          </filter>
        </svg>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={LOGO_LIGHT} alt={alt} className={className} style={style} />
    </>
  );
}
