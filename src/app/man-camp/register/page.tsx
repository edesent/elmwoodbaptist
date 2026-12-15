import type { Metadata } from "next";
import ManCampPageHero from "@/components/mancamp/ManCampPageHero";
import { PineMark } from "@/components/mancamp/Outdoor";
import { REGISTRATION_OPENS_LABEL, EARLY_DEADLINE_LABEL } from "@/components/mancamp/brand";
import RegisterButton from "@/components/mancamp/RegisterButton";
import RegistrationSubtitle from "@/components/mancamp/RegistrationSubtitle";

export const metadata: Metadata = {
  title: "Register",
  description: "Room options, pricing, and how to register for Man Camp.",
  alternates: { canonical: "/man-camp/register" },
};

const rooms = [
  { name: "Bunkhouse", price: "$125", note: "Early rate through April 15 · $150 regular rate", featured: true },
  { name: "Semi-Private Double", price: "$175", note: "Evalena House" },
  { name: "Private Room", price: "$200", note: "Allenhouse" },
];

export default function RegisterPage() {
  return (
    <>
      <ManCampPageHero
        eyebrow="Man Camp 10"
        title="Registration"
        subtitle={<RegistrationSubtitle />}
      />

      <section className="py-16 bg-parchment mc-topo">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="font-display text-base tracking-[0.3em] uppercase text-moss mb-3">Pick Your Bunk</p>
            <h2 className="font-display text-5xl font-bold uppercase text-bark">Room Options</h2>
            <div className="mt-8 max-w-3xl mx-auto bg-ember text-parchment rounded-sm px-6 py-6 shadow-md">
              <p className="font-display text-3xl md:text-4xl font-bold uppercase tracking-[0.06em] leading-tight">
                Year 10. Same Price.
              </p>
              <p className="text-xl mt-3 leading-relaxed">
                We are celebrating ten years of Man Camp, and we did not raise the price. Every room
                at Man Camp X costs the same as it did at Man Camp 9.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            {rooms.map((r) => (
              <div
                key={r.name}
                className={`p-8 rounded-sm text-center border-2 shadow-md ${
                  r.featured ? "bg-pine border-ember text-canvas" : "bg-canvas border-bark/15"
                }`}
              >
                <PineMark className={`w-8 h-8 mx-auto mb-3 ${r.featured ? "text-ember" : "text-moss"}`} />
                <h3 className={`font-display text-2xl font-semibold uppercase tracking-[0.08em] mb-2 ${r.featured ? "text-parchment" : "text-bark"}`}>
                  {r.name}
                </h3>
                <p className={`font-display text-5xl font-bold mb-2 ${r.featured ? "text-ember-light" : "text-ember"}`}>
                  {r.price}
                </p>
                <p className="text-base">{r.note}</p>
              </div>
            ))}
          </div>

          <div className="bg-canvas rounded-sm p-8 border-2 border-bark/15 border-l-8 border-l-ember max-w-3xl mx-auto">
            <h3 className="font-display text-3xl font-bold uppercase text-bark mb-4">Good to Know</h3>
            <ul className="space-y-3 text-lg">
              <li>
                <strong className="text-bark">Early registration ends April 15, 2027.</strong> Last year,
                registering early saved men $25 on a bunkhouse bed.
              </li>
              <li>Men who register by April 15 may split their payment into more than one payment.</li>
              <li>Private and semi-private rooms fill up first, so register early if you want one.</li>
            </ul>
          </div>

          <div className="text-center mt-12">
            <p className="text-lg mb-2">Ready to save your spot on the mountain?</p>
            <p className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-ember">
              Registration opens {REGISTRATION_OPENS_LABEL}
            </p>
            <p className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-bark mb-5">
              Early registration ends {EARLY_DEADLINE_LABEL}
            </p>
            <RegisterButton />
          </div>
        </div>
      </section>
    </>
  );
}
