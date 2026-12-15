import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LOGO_OPTION_2, CAMP_DATES, CAMP_PLACE } from "@/components/mancamp/brand";

// The picture that shows when someone texts or shares a Man Camp link.
// It is drawn from the current logo, dates, and place in brand.ts, so it updates with them.
export const alt = "Man Camp X, celebrating 10 years";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Same recoloring the site uses: white turns see through, black turns light, red stays red.
const RECOLOR =
  "-0.3834 0.1874 0.1960 0 0.9176 -1.3832 0.6760 0.7072 0 0.9216 -1.4058 0.6870 0.7187 0 0.9255 0.4322 -0.7819 -0.8003 0 1.0900";

const FONT = "https://cdn.jsdelivr.net/npm/@fontsource/oswald@5.3.1/files/oswald-latin-600-normal.woff";

async function loadFont() {
  try {
    const res = await fetch(FONT);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function Image() {
  const [png, font] = await Promise.all([
    readFile(join(process.cwd(), "public", LOGO_OPTION_2)),
    loadFont(),
  ]);

  // A PNG file keeps its width and height in bytes 16 to 23.
  const w = png.readUInt32BE(16);
  const h = png.readUInt32BE(20);
  const scale = Math.min(960 / w, 350 / h);
  const logo =
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
    `<filter id="f" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${RECOLOR}"/></filter>` +
    `<image filter="url(#f)" width="${w}" height="${h}" xlink:href="data:image/png;base64,${png.toString("base64")}"/></svg>`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          backgroundColor: "#141c14",
          backgroundImage: "radial-gradient(circle at 50% 42%, #3a4a37 0%, #222d21 45%, #141c14 100%)",
          paddingBottom: 34,
          fontFamily: "Oswald",
          color: "#f3ead7",
        }}
      >
        <svg
          width="1200"
          height="130"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          style={{ position: "absolute", left: 0, bottom: 0 }}
        >
          <path
            fill="#0b100b"
            fillOpacity="0.55"
            d="M0 120 L0 70 L90 40 L170 75 L260 20 L360 72 L450 45 L540 80 L640 30 L740 70 L820 50 L910 85 L1010 25 L1110 70 L1200 42 L1300 78 L1380 50 L1440 65 L1440 120 Z"
          />
          <path
            fill="#0b100b"
            d="M0 120 L0 95 L120 60 L210 92 L320 55 L430 98 L520 70 L610 100 L720 58 L830 96 L930 72 L1040 104 L1150 62 L1260 96 L1360 74 L1440 90 L1440 120 Z"
          />
        </svg>
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 10, color: "#e8684f" }}>CELEBRATING 10 YEARS</div>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img
          src={`data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`}
          width={Math.round(w * scale)}
          height={Math.round(h * scale)}
          style={{ marginTop: 14, marginBottom: 18 }}
        />
        <div style={{ display: "flex", fontSize: 58, letterSpacing: 3 }}>{CAMP_DATES.toUpperCase()}</div>
        <div style={{ display: "flex", fontSize: 27, letterSpacing: 3, marginTop: 4, color: "#ddd2ba" }}>
          {CAMP_PLACE.toUpperCase()}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: font ? [{ name: "Oswald", data: font, weight: 600, style: "normal" }] : undefined,
    },
  );
}
