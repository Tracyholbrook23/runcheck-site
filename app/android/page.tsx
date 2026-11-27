import type { Metadata } from "next";
import AndroidBeta from "./AndroidBeta";

export const metadata: Metadata = {
  title: "RunCheck for Android - Join the Beta",
  description:
    "Get RunCheck on Android before it launches on Google Play. Join the beta in 2 minutes.",
  alternates: { canonical: "/android" },
  openGraph: {
    title: "RunCheck for Android - Join the Beta",
    description: "Get RunCheck on Android before it launches on Google Play.",
    url: "https://www.theruncheck.app/android",
    images: [{ url: "/runcheck-logo1.png", width: 1024, height: 1024, alt: "RunCheck" }],
  },
};

export default function AndroidPage() {
  return <AndroidBeta />;
}
