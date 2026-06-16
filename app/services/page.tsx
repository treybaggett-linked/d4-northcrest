import type { Metadata } from "next";
import { ServicesPageClient } from "./services-client";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Accounting, tax, bookkeeping, audit, advisory, payroll, and estate planning services for growing businesses.",
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
