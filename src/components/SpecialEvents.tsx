import AnimateOnScroll from "./AnimateOnScroll";
import { getUpcomingSpecialEvents, type SpecialEvent } from "@/lib/specialEvents";

// Homepage Special Event sections. Events come from src/lib/specialEvents.ts
// and come down on their own once they have passed.

function SpecialEventSection({ event, index }: { event: SpecialEvent; index: number }) {
  const imageOnRight = index % 2 === 1;

  return (
    <section
      id={event.id}
      className={`py-28 bg-brown-deep overflow-hidden ${index > 0 ? "border-t border-white/10" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimateOnScroll className={imageOnRight ? "lg:order-2" : ""}>
            <div className="rounded-2xl overflow-hidden shadow-2xl bg-white p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={event.image} alt={event.imageAlt} className="w-full h-auto rounded-lg" />
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={150} className={imageOnRight ? "lg:order-1" : ""}>
            <div>
              <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-gold-light mb-3">
                Special Event
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight mb-3">
                {event.title}
              </h2>
              <p className="text-white/70 mb-7">{event.summary}</p>

              <dl className="space-y-3 border-t border-white/10 pt-6">
                {event.facts.map((f) => (
                  <div key={f.label} className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="sm:w-28 flex-shrink-0 text-xs font-bold tracking-[0.16em] uppercase text-gold-light/80 pt-1">
                      {f.label}
                    </dt>
                    <dd className="text-white font-medium">{f.value}</dd>
                  </div>
                ))}
              </dl>

              {event.verse && (
                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="font-serif text-xl italic text-white leading-relaxed">
                    &ldquo;{event.verse}&rdquo;
                  </p>
                  {event.verseRef && (
                    <p className="text-xs font-bold tracking-[0.16em] uppercase text-gold-light/80 mt-2">
                      {event.verseRef}
                    </p>
                  )}
                </div>
              )}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}

export default function SpecialEvents() {
  const events = getUpcomingSpecialEvents();
  if (events.length === 0) return null;

  return (
    <>
      {events.map((event, i) => (
        <SpecialEventSection key={event.id} event={event} index={i} />
      ))}
    </>
  );
}

/** Smaller Special Event cards for the Church Calendar page. */
export function SpecialEventCards() {
  const events = getUpcomingSpecialEvents();
  if (events.length === 0) return null;

  return (
    <div className="mt-16 space-y-8">
      {events.map((event) => (
        <div
          key={event.id}
          className="rounded-2xl border border-cream-dark overflow-hidden bg-cream"
        >
          <div className="grid md:grid-cols-2 items-center">
            <div className="bg-white p-4 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={event.image} alt={event.imageAlt} className="w-full h-auto rounded-lg" />
            </div>
            <div className="p-8 md:p-10">
              <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-gold-dark mb-3">
                Special Event
              </span>
              <h3 className="font-serif text-3xl font-bold text-text-dark leading-tight mb-3">
                {event.title}
              </h3>
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-brown-light mb-2">
                {event.when}
              </p>
              <p className="text-text-body leading-relaxed">{event.cardText}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
