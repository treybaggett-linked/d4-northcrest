import type { Metadata } from "next";
import { TeamPageClient } from "./team-client";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the advisors at Northcrest. Deep technical expertise, genuine client commitment, and the kind of responsiveness you would expect from a true business partner.",
};

export default function TeamPage() {
  return <TeamPageClient />;
}
