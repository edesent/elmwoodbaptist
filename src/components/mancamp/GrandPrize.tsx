import type { ReactNode } from "react";
import { MountainRidge, PineMark } from "@/components/mancamp/Outdoor";

// The Man Camp X giveaways. Update photos, names, and descriptions here.

// Grand Prize
//   photo: the finished display picture of the prize (a tall picture, about 4 wide by 5 tall)
const PRIZE = {
  photo: "/mancamp/man-camp-x-grand-prize-tikka-t3x-rifle.jpg",
  name: "Tikka T3x SuperLite",
  subtitle: ".300 Winchester Magnum • Threaded Barrel",
  intro:
    "To celebrate ten years on the mountain, one man will win this rifle at Man Camp X. Built in Finland, the Tikka T3x SuperLite is a light, accurate bolt action rifle made for long days in rough country, and in .300 Win Mag it has plenty of reach for elk, mule deer, and anything else the Colorado high country has to offer.",
  features: [
    "Chambered in .300 Winchester Magnum",
    "Fluted stainless steel barrel, threaded 5/8”-24 for a muzzle brake or suppressor",
    "Stainless steel bolt and receiver",
    "Smooth two lug bolt with a 75° lift that keeps your hand clear of the scope",
    "Adjustable single stage trigger",
    "Free floated barrel with a steel recoil lug",
    "Receiver drilled and tapped, ready for a scope",
    "Bass Pro Shops and Cabela’s exclusive model",
  ],
};

// Founder's Night giveaway
const FOUNDERS = {
  photo:
    "https://assets.basspro.com/image/upload/b_rgb:FFFFFF,c_pad,dpr_1.0,f_auto,h_500,q_auto,w_800/c_pad,h_500,w_800/v1/ProductImages/450/master1_101746026_main?pgw=1",
  name: "Savage Axis 2 Pro Midnight XP",
  subtitle: ".308 Winchester • Rifle and Scope Combo",
  intro:
    "On Founder’s Night, when Pastor Josh Lehman, the man who started Man Camp, returns to preach, one man will win this ready to hunt rifle and scope package.",
  features: [
    "Chambered in .308 Winchester",
    "Viridian 3-9x40mm scope included",
    "User adjustable Savage AccuTrigger",
    "Platinum Cerakote action",
    "Spiral fluted, threaded barrel",
    "Detachable 4 round magazine",
    "TrueTimber Midnight camo stock with ambidextrous palm swells",
    "Bass Pro Shops and Cabela’s exclusive model",
  ],
};

// Giveaway rules shown under the giveaways. Add more rules here.
const GIVEAWAY_RULES = [
  "Every registered man is entered in the drawing once.",
  "Earn more chances to win by taking part in the games each night.",
  "You must be present to win.",
  "To win a rifle, you must be legally able to own a firearm. After camp, the winner will meet a Man Camp leader at a licensed firearms dealer to transfer the rifle, and the Man Camp leader will cover all transfer and background check fees. Colorado law requires a background check and a waiting period of at least 3 days before the winner can take the rifle home.",
];

// Warm spotlight on a deep forest backdrop for the Founder's Night rifle.
const SPOTLIGHT =
  "radial-gradient(ellipse 72% 62% at 50% 50%, #f8efdc 0%, #ecdab6 22%, #c39b67 42%, #6a5537 58%, #2a2a1e 74%, #141c14 100%)";

// More giveaways (small cards). Add or remove entries here.
//   photo: web address of the item's photo (a plain white background looks best)
//   cover: true for a photo with its own background, so it fills the whole picture area
const MORE: { photo: string; name: string; text: string; cover?: boolean }[] = [
  {
    photo:
      "https://assets.basspro.com/image/upload/b_rgb:FFFFFF,c_pad,dpr_1.0,f_auto,h_500,q_auto,w_800/c_pad,h_500,w_800/v1/ProductImages/350/master1_100981304_main?pgw=1",
    name: "Masterbuilt 30” Digital Electric Smoker",
    text: "Set the time and temperature and let it work. 711 square inches of cooking space on four racks, digital controls up to 275°F, and a side wood chip loader, so you never have to open the door.",
  },
  {
    photo: "/mancamp/meat-package.png",
    cover: true,
    name: "$300 Beef Package",
    text: "Fill your freezer with $300 worth of quality beef: thick, well marbled steaks for the grill and plenty more for the family table. Fire up the grill, call the family over, and eat like a man who just came home from Man Camp.",
  },
  {
    photo:
      "https://assets.basspro.com/image/upload/b_rgb:FFFFFF,c_pad,dpr_1.0,f_auto,h_500,q_auto,w_800/c_pad,h_500,w_800/v1/ProductImages/700/master1_102044011_main",
    name: "Cabela’s Meat Processing Combo",
    text: "Everything you need to take game from the field to the freezer: a #8 electric meat grinder, a 7.5” heavy duty food slicer, and a heavy duty vacuum sealer.",
  },
  {
    photo: "/mancamp/screenshot-2026-11-30-at-8-32-41-am.png",
    name: "52 Quart Hard Cooler",
    text: "Keeps food and drinks cold for up to 6 days with 2.5 inches of foam insulation and a silicone lid seal. It holds about 45 to 50 cans and comes with a built in bottle opener, a cup holder on the lid, a dry goods basket, and a divider.",
  },
  {
    photo:
      "https://assets.basspro.com/image/upload/b_rgb:FFFFFF,c_pad,dpr_1.0,f_auto,h_500,q_auto,w_800/c_pad,h_500,w_800/v1/ProductImages/100/master1_101427954_main?pgw=1",
    name: "Pflueger President Spinning Reel",
    text: "Size 30. A longtime favorite of walleye and bass fishermen, with a light graphite body, 10 stainless steel bearings, and a braid ready aluminum spool.",
  },
  {
    photo:
      "https://assets.basspro.com/image/upload/b_rgb:FFFFFF,c_pad,dpr_1.0,f_auto,h_500,q_auto,w_800/c_pad,h_500,w_800/v1/ProductImages/100/master1_100273329_main?pgw=1",
    name: "Johnny Morris CarbonLite 2.0 Spinning Reel",
    text: "Size 30. A light, durable reel from Bass Pro Shops with a carbon composite body, a double anodized aluminum spool, 7+1 bearings, and a quick 6.2:1 gear ratio.",
  },
  {
    photo: "/mancamp/screenshot-2026-11-30-at-8-32-41-am.png",
    name: "52 Quart Hard Cooler",
    text: "Keeps food and drinks cold for up to 6 days with 2.5 inches of foam insulation and a silicone lid seal. It holds about 45 to 50 cans and comes with a built in bottle opener, a cup holder on the lid, a dry goods basket, and a divider.",
  },
];

function Feature({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <li className="flex items-start gap-3 text-lg leading-snug">
      <PineMark className={`w-5 h-5 shrink-0 mt-1 ${light ? "text-ember-light" : "text-ember"}`} />
      <span>{children}</span>
    </li>
  );
}

function SubHeading({ eyebrow, title, first = false }: { eyebrow: string; title: string; first?: boolean }) {
  return (
    <div className={`text-center mb-10 ${first ? "mt-0" : "mt-20"}`}>
      <div className="flex items-center justify-center gap-3 mb-4">
        <span className="h-0.5 w-12 bg-bark/30" />
        <PineMark className="w-7 h-7 text-moss" />
        <span className="h-0.5 w-12 bg-bark/30" />
      </div>
      <p className="font-display text-base tracking-[0.3em] uppercase text-moss mb-2">{eyebrow}</p>
      <h3 className="font-display text-4xl font-bold uppercase text-bark">{title}</h3>
    </div>
  );
}

export function GrandPrizeSection() {
  return (
    <section id="grand-prize" className="py-20 bg-parchment mc-topo scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="font-display text-base tracking-[0.3em] uppercase text-moss mb-3">
            &#9670; Man Camp X &#9670;
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-bold uppercase text-bark">The Giveaways</h2>
        </div>

        {/* Grand Prize */}
        <SubHeading eyebrow="Celebrating Ten Years" title="The Grand Prize" first />
        <div className="bg-canvas rounded-sm border-2 border-bark/15 shadow-xl overflow-hidden grid lg:grid-cols-5">
          {/* The rifle on display: a finished picture with the dark backdrop, campfire glow, and X, plus the red Grand Prize tag. */}
          <div className="relative lg:col-span-3 bg-[#171f17] overflow-hidden aspect-square lg:aspect-auto lg:min-h-[36rem] border-b-4 lg:border-b-0 lg:border-r-4 border-ember">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PRIZE.photo}
              alt={`${PRIZE.name} bolt action rifle in ${PRIZE.subtitle}`}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <p className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 bg-ember text-parchment font-display text-sm sm:text-base uppercase tracking-[0.2em] px-4 py-2 rounded-sm shadow-lg">
              &#9670; Man Camp X Grand Prize
            </p>
          </div>

          <div className="lg:col-span-2 p-8 md:p-10 flex flex-col">
            <p className="font-display text-sm tracking-[0.25em] uppercase text-ember mb-1">Grand Prize</p>
            <h3 className="font-display text-4xl font-bold uppercase tracking-[0.04em] text-bark leading-tight">
              {PRIZE.name}
            </h3>
            <p className="font-display text-lg uppercase tracking-[0.12em] text-moss mt-2">{PRIZE.subtitle}</p>

            <p className="text-lg leading-relaxed mt-5">{PRIZE.intro}</p>

            <ul className="mt-6 space-y-3">
              {PRIZE.features.map((f) => (
                <Feature key={f}>{f}</Feature>
              ))}
            </ul>
          </div>
        </div>

        {/* Founder's Night */}
        <SubHeading eyebrow="Founder&rsquo;s Night" title="The Founder&rsquo;s Night Giveaway" />
        <div className="bg-pine text-canvas rounded-sm border-2 border-bark/15 shadow-xl overflow-hidden grid lg:grid-cols-5">
          {/* The rifle on display: a warm spotlight on a dark forest backdrop with the red Man Camp
              diamond. A filter turns the photo's white background see through, so the rifle stands on
              its own in its true colors. The photo is enlarged because the store photo has wide margins. */}
          <div className="relative isolate overflow-hidden lg:col-span-3 flex items-center justify-center aspect-square lg:aspect-auto lg:min-h-[40rem] border-b-4 lg:border-b-0 lg:border-r-4 border-ember">
            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <filter id="mc-white-out" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
                <feColorMatrix
                  type="matrix"
                  values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -4.762 -4.762 -4.762 0 13.86"
                  result="cut"
                />
                {/* Trim a hair off the edge so no white outline is left around the rifle. */}
                <feMorphology in="cut" operator="erode" radius="0.75" result="trimmed" />
                <feComposite in="cut" in2="trimmed" operator="in" />
              </filter>
            </svg>
            <div className="absolute inset-0" style={{ background: SPOTLIGHT }} aria-hidden="true" />
            <svg
              viewBox="0 0 380 150"
              className="absolute top-1/2 left-1/2 w-[86%] -translate-x-1/2 -translate-y-1/2"
              aria-hidden="true"
            >
              <polygon points="190,4 376,75 190,146 4,75" fill="var(--color-ember)" />
            </svg>
            <div className="absolute bottom-0 inset-x-0">
              <MountainRidge className="text-black/50" />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={FOUNDERS.photo}
              alt={`${FOUNDERS.name} ${FOUNDERS.subtitle}`}
              className="relative shrink-0 max-w-none w-[150%] h-auto"
              style={{ filter: "url(#mc-white-out) drop-shadow(0 18px 18px rgba(0,0,0,0.45))" }}
            />
            <p className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 bg-ember text-parchment font-display text-sm sm:text-base uppercase tracking-[0.2em] px-4 py-2 rounded-sm shadow-lg">
              &#9670; Founder&rsquo;s Night
            </p>
          </div>
          <div className="lg:col-span-2 p-8 md:p-10">
            <h4 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-[0.04em] text-parchment leading-tight">
              {FOUNDERS.name}
            </h4>
            <p className="font-display text-lg uppercase tracking-[0.12em] text-ember-light mt-2">{FOUNDERS.subtitle}</p>
            <p className="text-lg leading-relaxed mt-5">{FOUNDERS.intro}</p>
            <ul className="mt-6 space-y-3">
              {FOUNDERS.features.map((f) => (
                <Feature key={f} light>
                  {f}
                </Feature>
              ))}
            </ul>
          </div>
        </div>

        {/* More Giveaways */}
        <SubHeading eyebrow="Throughout the Weekend" title="More Giveaways" />
        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {MORE.map((g, i) => (
            <div
              key={g.name}
              className={`bg-canvas rounded-sm border-2 border-bark/15 shadow-md overflow-hidden flex flex-col ${
                // When the count is odd, center the last card under the others.
                MORE.length % 2 === 1 && i === MORE.length - 1
                  ? "sm:col-span-2 sm:justify-self-center sm:w-[calc(50%-0.75rem)] lg:w-[calc(50%-1rem)]"
                  : ""
              }`}
            >
              <div className="bg-white aspect-[4/3] flex items-center justify-center p-4 border-b-4 border-ember">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.photo} alt={g.name} className="max-w-full max-h-full object-contain" />
              </div>
              <div className="p-6 flex-1">
                <h4 className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-bark leading-tight">
                  {g.name}
                </h4>
                <p className="text-lg leading-relaxed mt-3">{g.text}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center font-display text-lg uppercase tracking-[0.15em] text-moss mt-10">
          More giveaways may be announced before camp.
        </p>

        {/* Giveaway rules */}
        <div className="bg-canvas rounded-sm p-8 border-2 border-bark/15 border-l-8 border-l-ember max-w-3xl mx-auto mt-10">
          <h3 className="font-display text-2xl font-bold uppercase text-bark mb-3">Giveaway Rules</h3>
          <ul className="space-y-3 text-lg leading-relaxed">
            {GIVEAWAY_RULES.map((rule) => (
              <Feature key={rule}>{rule}</Feature>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
