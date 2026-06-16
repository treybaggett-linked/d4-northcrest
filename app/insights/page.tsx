import type { Metadata } from "next";
import { InsightsPageClient } from "./insights-client";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical accounting, tax, and advisory perspectives from the Northcrest Advisors team.",
};

export default function InsightsPage() {
  return <InsightsPageClient />;
}
