import type { Metadata } from "next";
import { AboutPageClient } from "./about-client";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Northcrest Advisors was founded on a simple promise: technically excellent accounting and a genuine business partnership — same-day responsiveness, plain-language communication, and proactive advisory for growing businesses.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
