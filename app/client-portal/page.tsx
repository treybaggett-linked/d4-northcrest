// PLACEHOLDER — Client portal is not yet functional.
// The sign-in form is disabled. Wire to your auth provider (Clerk, Auth0, etc.)
// when ready to go live.

import type { Metadata } from "next";
import { ClientPortalContent } from "./portal-content";

export const metadata: Metadata = {
  title: "Client Portal",
  description:
    "Secure client portal for Northcrest Advisors clients. Contact us to set up your access.",
};

export default function ClientPortalPage() {
  return <ClientPortalContent />;
}
