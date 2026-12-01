// "Add to My Calendar" buttons for Man Camp 10.
//   Google Calendar opens Google with the event filled in.
//   Apple and Outlook download a calendar file that phones and computers open on their own.
// To change the dates, update both GOOGLE_URL and the file public/mancamp/man-camp-10.ics.

const GOOGLE_URL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  "&text=" + encodeURIComponent("Man Camp 10") +
  "&dates=20270923T220000Z/20270925T183000Z" +
  "&location=" + encodeURIComponent("Silver State Baptist Youth Camp, Sedalia, Colorado") +
  "&details=" +
  encodeURIComponent(
    "Man Camp 10 at Silver State Baptist Youth Camp. Check in begins at 4:00 PM Thursday. The weekend ends with a sack lunch at 12:30 PM Saturday. Schedule, packing list, and details: https://mancamp.elmwoodbaptist.org"
  );

const ICS_FILE = "/mancamp/man-camp-10.ics";

function CalendarIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="1.5" />
      <path d="M3 10h18M8 3v4M16 3v4" strokeLinecap="square" />
    </svg>
  );
}

// tone: "dark" for use on the dark green banner, "light" for light sections
export default function AddToCalendar({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const link =
    tone === "dark"
      ? "border-parchment/50 text-parchment hover:border-ember-light hover:text-ember-light"
      : "border-bark/30 text-bark hover:border-ember hover:text-ember";
  const label = tone === "dark" ? "text-canvas" : "text-bark";
  const cls = `inline-flex items-center gap-2 font-display text-base uppercase tracking-[0.12em] px-5 py-2.5 rounded-sm border-2 transition-colors ${link}`;

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <span className={`flex items-center gap-2 font-display text-base uppercase tracking-[0.15em] ${label}`}>
        <CalendarIcon />
        Add to My Calendar:
      </span>
      <a href={GOOGLE_URL} target="_blank" rel="noopener noreferrer" className={cls}>
        Google
      </a>
      <a href={ICS_FILE} download="Man Camp 10.ics" className={cls}>
        iPhone, Apple, or Outlook
      </a>
    </div>
  );
}
