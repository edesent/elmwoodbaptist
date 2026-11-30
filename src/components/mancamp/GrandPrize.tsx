import { PineMark } from "@/components/mancamp/Outdoor";

// The Man Camp X Grand Prize. Update the photo, name, and description here.
//   photo: web address of the prize photo (a plain white background looks best)
const PRIZE = {
  photo:
    "https://assets.basspro.com/image/upload/b_rgb:FFFFFF,c_pad,dpr_1.0,f_auto,h_500,q_auto,w_800/c_pad,h_500,w_800/v1/ProductImages/450/master1_101745955_main?pgw=1",
  name: "Tikka T3x SuperLite",
  subtitle: ".300 Winchester Magnum • Threaded Barrel",
  intro:
    "To celebrate ten years on the mountain, one man will head home from Man Camp X with this rifle. Built in Finland, the Tikka T3x SuperLite is a light, accurate bolt action rifle made for long days in rough country, and in .300 Win Mag it has plenty of reach for elk, mule deer, and anything else the Colorado high country has to offer.",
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

export function GrandPrizeSection() {
  return (
    <section id="grand-prize" className="py-20 bg-parchment mc-topo border-t-2 border-bark/10 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="font-display text-base tracking-[0.3em] uppercase text-moss mb-3">
            &#9670; Man Camp X &#9670;
          </p>
          <h2 className="font-display text-5xl font-bold uppercase text-bark">The Grand Prize Giveaway</h2>
        </div>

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
                <li key={f} className="flex items-start gap-3 text-lg leading-snug">
                  <PineMark className="w-5 h-5 text-ember shrink-0 mt-1" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
