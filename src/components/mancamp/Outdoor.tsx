// A mountain ridgeline used to divide sections on the Man Camp pages.
// "className" sets the color of the mountains (e.g. "text-pine").
export function MountainRidge({ className = "text-pine" }: { className?: string }) {
  return (
    <div className={`w-full leading-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-16 md:h-24 block">
        <path
          fill="currentColor"
          fillOpacity="0.45"
          d="M0 120 L0 70 L90 40 L170 75 L260 20 L360 72 L450 45 L540 80 L640 30 L740 70 L820 50 L910 85 L1010 25 L1110 70 L1200 42 L1300 78 L1380 50 L1440 65 L1440 120 Z"
        />
        <path
          fill="currentColor"
          d="M0 120 L0 95 L120 60 L210 92 L320 55 L430 98 L520 70 L610 100 L720 58 L830 96 L930 72 L1040 104 L1150 62 L1260 96 L1360 74 L1440 90 L1440 120 Z"
        />
      </svg>
    </div>
  );
}

// The red diamond with the X from the Man Camp X logo, traced from the logo itself.
// "className" sets the size (e.g. "w-16 h-auto").
export function XDiamond({ className = "w-16 h-auto", title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 297 100"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <clipPath id="mc-x-diamond">
          <polygon points="148.5,0 297,50 148.5,100 0,50" />
        </clipPath>
      </defs>
      <polygon points="148.5,0 297,50 148.5,100 0,50" fill="var(--color-ember)" />
      <path
        clipPath="url(#mc-x-diamond)"
        fill="#eaebec"
        d="M96.0 17.2 L129.0 48.5 L95.2 78.0 L93.2 82.8 L122.5 91.8 L123.8 86.2 L147.2 63.8 L172.0 87.2 L173.2 92.8 L206.8 81.5 L168.8 47.5 L200.5 17.0 L170.2 7.0 L169.0 12.5 L150.5 33.0 L131.8 13.5 L129.5 6.0 Z"
      />
    </svg>
  );
}

// A simple pine tree mark.
export function PineMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="currentColor">
      <path d="M16 2 L9 12 H13 L7 20 H12 L5 28 H27 L20 20 H25 L19 12 H23 Z" />
      <rect x="14.5" y="27" width="3" height="4" />
    </svg>
  );
}
