// ─────────────────────────────────────────────────────────────────────────────
// SPECIAL EVENTS
//
// This one list runs the Special Event sections on the homepage AND the
// Special Event cards on the Church Calendar page.
//
// Each event stays on the site through its date (Colorado time) and comes
// down on its own the next day. The pages refresh every hour, so a finished
// event disappears shortly after midnight.
//
// To add an event, copy one of the entries below and change the details.
// Events show in date order, so it doesn't matter where you add it.
//   date     — the day of the event, written "YYYY-MM-DD"
//   endDate  — (optional) the last day, for events that run several days
//   image    — the graphic, saved in the public/events folder
// ─────────────────────────────────────────────────────────────────────────────

export interface SpecialEvent {
  id: string;
  title: string;
  date: string;
  endDate?: string;
  when: string;
  image: string;
  imageAlt: string;
  /** Longer description for the homepage section. */
  summary: string;
  /** Shorter description for the Church Calendar page card. */
  cardText: string;
  facts: { label: string; value: string }[];
  verse?: string;
  verseRef?: string;
}

export const specialEvents: SpecialEvent[] = [
  {
    id: "praise-and-pie",
    title: "Praise and Pie Testimony Time",
    date: "2026-11-25",
    when: "Wednesday, November 25 · 6:00 PM",
    image: "/events/autumn-praise-and-pie-gathering.png",
    imageAlt:
      "Praise and Pie Testimony Time, Wednesday, November 25 at 6:00 PM, Elmwood Baptist Church",
    summary:
      "Join us for an evening of thanksgiving! The church is providing the pie, and you bring the praise. Come ready to share how God has been good to you throughout this year, and be encouraged as your church family does the same. Everyone is welcome!",
    cardText:
      "The church is providing the pie, and you bring the praise! Come ready to share how God has been good to you throughout this year, and be encouraged as your church family does the same. Everyone is welcome!",
    facts: [
      { label: "When", value: "Wednesday, November 25 · 6:00 PM" },
      { label: "Pies", value: "Provided by the church" },
      { label: "You Bring", value: "Your testimony of God's goodness this year" },
    ],
    verse: "Let the redeemed of the LORD say so",
    verseRef: "Psalm 107:2",
  },
  {
    id: "festival-of-lights",
    title: "Festival of Lights",
    date: "2026-12-12",
    when: "Saturday, December 12 · 5:00 PM",
    image: "/events/brighton-festival-of-lights-parade.png",
    imageAlt: "Brighton Festival of Lights Christmas Parade, Saturday, December 12 at 5:00 PM",
    summary:
      "Join your church family for the Brighton Festival of Lights Christmas Parade! We will meet at the church and enjoy the lights of the season together. Come out and see our church’s new float!",
    cardText:
      "Meet at the church, and come out and see our church’s new float! Everyone is welcome!",
    facts: [
      { label: "When", value: "Saturday, December 12 · 5:00 PM" },
      { label: "Where", value: "Meet at the church" },
      { label: "Who", value: "Everyone is welcome!" },
    ],
    verse: "I am the light of the world",
    verseRef: "John 8:12",
  },
  {
    id: "candlelight-service",
    title: "Christmas Day Candlelight Service",
    date: "2026-12-25",
    when: "Friday, December 25 · 6:00 PM",
    image: "/events/christmas-candlelight-service.jpg",
    imageAlt:
      "Christmas Day Candlelight Service, Friday, December 25 at 6:00 PM, Elmwood Baptist Church",
    summary:
      "Come and celebrate the birth of our Saviour! Join your church family on Christmas evening as we worship the newborn King together by candlelight.",
    cardText: "Come and celebrate the birth of our Saviour! Everyone is welcome!",
    facts: [
      { label: "When", value: "Friday, December 25 · 6:00 PM" },
      { label: "Where", value: "Elmwood Baptist Church" },
      { label: "Who", value: "Everyone is welcome!" },
    ],
    verse:
      "For unto you is born this day in the city of David a Saviour, which is Christ the Lord.",
    verseRef: "Luke 2:11",
  },
];

/** Today's date in Colorado, written "YYYY-MM-DD". */
function todayInColorado(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Denver",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Events that haven't happened yet (or are happening today), soonest first. */
export function getUpcomingSpecialEvents(now: Date = new Date()): SpecialEvent[] {
  const today = todayInColorado(now);
  return specialEvents
    .filter((e) => (e.endDate ?? e.date) >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
}
