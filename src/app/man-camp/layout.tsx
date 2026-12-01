import type { Metadata } from "next";
import { Oswald } from "next/font/google";
import ManCampNav from "@/components/mancamp/ManCampNav";
import ManCampFooter from "@/components/mancamp/ManCampFooter";
import ClearHash from "@/components/mancamp/ClearHash";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Man Camp | Elmwood Baptist Church",
    template: "%s | Man Camp",
  },
  // Unlisted for now: search engines are asked not to list any Man Camp page.
  robots: { index: false, follow: false },
};

export default function ManCampLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${oswald.variable} flex-1 flex flex-col bg-parchment text-bark-light`}>
      <ClearHash />
      <ManCampNav />
      <main className="flex-1 pt-20 text-lg">{children}</main>
      <ManCampFooter />
    </div>
  );
}
