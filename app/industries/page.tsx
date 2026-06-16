import type { Metadata } from "next";
import { IndustriesPageClient } from "./industries-client";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Specialized accounting and tax expertise for construction, real estate, healthcare, manufacturing, nonprofits, and professional services.",
};

export default function IndustriesPage() {
  return <IndustriesPageClient />;
}
