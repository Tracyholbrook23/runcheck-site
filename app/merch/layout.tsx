import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Merch - RunCheck | Tees, Hats & Shorts",
  description: "Shop RunCheck gear: the embroidered snapback in black, tan, and white, the RunCheck Logo Tee in black, orange, and white, and youth logo shorts. Join the list to hear about new drops first.",
};

export default function MerchLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
