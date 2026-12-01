import type { Metadata } from "next";
import Link from "next/link";
import ManCampPageHero from "@/components/mancamp/ManCampPageHero";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about Man Camp.",
  alternates: { canonical: "/man-camp/faq" },
};

// list: an optional bulleted list shown under the answer
// red: an optional word in the question to show in red
// link: an optional link shown at the end of the answer
// The church phone number in any answer becomes a tap to call link on phones.
const faqs: {
  q: string;
  a: string;
  list?: string[];
  after?: string;
  red?: string;
  link?: { href: string; label: string };
}[] = [
  {
    q: "What is Man Camp?",
    a: "Man Camp is the annual men\u2019s retreat of Elmwood Baptist Church. It is three days of bold preaching, real fellowship, and time in God\u2019s creation, built to strengthen men in their walk with God.",
  },
  {
    q: "Where is it held?",
    a: "Man Camp 10 will be held at Silver State Baptist Youth Camp in Sedalia, Colorado. There is a map and directions on the Man Camp home page.",
    link: { href: "/man-camp#map", label: "See the map and directions" },
  },
  {
    q: "When is Man Camp 10?",
    a: "Thursday, September 23 through Saturday, September 25, 2027.",
  },
  {
    q: "Is there a minimum age?",
    a: "Yes. Man Camp is for men 16 and older. Fathers are welcome to bring sons who are 16 or older.",
  },
  {
    q: "Can I come for only part of the weekend?",
    a: "Yes. Call the church office at (303) 659-3818 to find out more.",
  },
  {
    q: "What if I arrive after 4:00 PM on Thursday?",
    a: "Check in begins at 4:00 PM on Thursday. If you arrive later, find a camp leader and get signed in.",
  },
  {
    q: "How much does it cost?",
    a: "Last year, bunkhouse beds were $125 with early registration or $150 regular, a semi-private double was $175, and a private room was $200. Pricing for Man Camp 10 will be posted when registration opens on January 4, 2027. Early registration ends April 15, 2027.",
  },
  {
    q: "Are meals included?",
    a: "Yes. All meals are included in the price, from the opening BBQ on Thursday evening through the sack lunch on Saturday.",
  },
  {
    q: "Can I split my payment?",
    a: "Yes, but only if you register early. Men who register by April 15, 2027 may split their payment into more than one payment. Details will be listed when registration opens on January 4.",
  },
  {
    q: "Can I get a refund?",
    a: "Refunds are issued at the discretion of Man Camp leadership. Call the church office at (303) 659-3818 to ask.",
  },
  {
    q: "Do I have to do the hike?",
    a: "No. The hike is completely optional, but we hope you will come. It leaves at 5:00 AM on Saturday. If you do not hike, get up at 7:00 AM, spend time in your Bible like the other mornings, and then join everyone for breakfast at 8:15.",
  },
  {
    q: "What should I bring?",
    a: "Bring your KJV Bible. The full packing list is at the bottom of the Schedule page.",
    link: { href: "/man-camp/schedule#packing-list", label: "See the packing list" },
  },
  {
    q: "What should I not bring?",
    red: "not",
    a: "Please leave these at home:",
    list: [
      "Alcohol or drugs of any kind",
      "Tobacco, vapes, dip, or chew",
      "Firearms, fireworks, or other weapons",
      "ATVs, side by sides, dirt bikes, or any other off road vehicles",
      "Pets",
    ],
    after: "If you are not sure about something, call the church office and ask before you come.",
  },
  {
    q: "What should I wear?",
    a: "Most men wear casual clothes, like flannel shirts, polos, button ups, and pants, to the morning and afternoon services. Some wear button ups and khakis for the evening service. Bring a jacket for the evenings and good shoes, since there is a lot of walking up and down hills.",
  },
  {
    q: "Is the altitude something to think about?",
    a: "Yes. The camp sits at almost 7,500 feet, so drink plenty of water throughout the weekend.",
  },
  {
    q: "I have trouble walking. Is there help getting around?",
    a: "Yes. There is a lot of walking up and down hills at camp, and golf cart rides are available for men who cannot walk the hills.",
  },
  {
    q: "I use a CPAP machine. Which room should I choose?",
    a: "Choose a private room in Allenhouse or a semi-private room in Evalena House. Those rooms have electrical outlets, which makes them a better fit for a CPAP machine or for men with a disability. They cost a bit more, but you will know you have the outlet you need.",
  },
  {
    q: "Is there cell service or Wi-Fi at camp?",
    a: "No. There is no cell service or Wi-Fi at camp. Load your directions before you leave town, and let your family know you will be out of reach for the weekend.",
  },
  {
    q: "Who do I call with questions?",
    a: "Call the church office at (303) 659-3818 and we will be glad to help.",
  },
];

const PHONE = "(303) 659-3818";

// Turns the church phone number in an answer into a tap to call link.
function withPhoneLink(text: string) {
  if (!text.includes(PHONE)) return text;
  const [before, ...rest] = text.split(PHONE);
  return (
    <>
      {before}
      <a href="tel:+13036593818" className="text-ember font-semibold underline underline-offset-2 whitespace-nowrap">
        {PHONE}
      </a>
      {rest.join(PHONE)}
    </>
  );
}

export default function FaqPage() {
  return (
    <>
      <ManCampPageHero eyebrow="Man Camp" title="Questions & Answers" />

      <section className="py-16 bg-parchment mc-topo">
        <div className="max-w-3xl mx-auto px-6 space-y-4">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group bg-canvas rounded-sm border-2 border-bark/15 border-l-8 border-l-pine open:border-l-ember p-6 shadow-sm"
            >
              <summary className="cursor-pointer list-none flex justify-between items-center gap-4">
                <span className="font-display text-2xl font-semibold uppercase tracking-[0.05em] text-bark">
                  {f.red && f.q.includes(` ${f.red} `) ? (
                    <>
                      {f.q.split(` ${f.red} `)[0]} <span className="text-ember">{f.red}</span>{" "}
                      {f.q.split(` ${f.red} `).slice(1).join(` ${f.red} `)}
                    </>
                  ) : (
                    f.q
                  )}
                </span>
                <span className="font-display text-ember text-4xl leading-none group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-lg leading-relaxed mt-4">{withPhoneLink(f.a)}</p>
              {f.list && (
                <ul className="mt-3 space-y-2">
                  {f.list.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-lg leading-snug">
                      <span className="text-ember font-bold mt-0.5" aria-hidden="true">
                        &#10005;
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {f.after && <p className="text-lg leading-relaxed mt-4">{withPhoneLink(f.after)}</p>}
              {f.link && (
                <Link
                  href={f.link.href}
                  className="inline-block mt-4 font-display text-base uppercase tracking-[0.2em] text-ember hover:text-pine"
                >
                  {f.link.label} &rarr;
                </Link>
              )}
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
