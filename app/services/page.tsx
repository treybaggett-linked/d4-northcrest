import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { SERVICES } from "@/lib/site-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Accounting, tax, bookkeeping, audit, advisory, payroll, and estate planning services for growing businesses.",
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Header band */}
      <section className="bg-gray-950 pt-36 pb-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <Badge
            variant="outline"
            className="mb-6 border-white/20 text-white/70"
          >
            What We Offer
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Services
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">
            Integrated accounting, tax, and advisory services sized for the way
            modern businesses grow — from first-year startups to established
            regional companies.
          </p>
        </div>
      </section>

      {/* Card grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-gray-900/50"
              >
                {/* Image */}
                <div className="overflow-hidden">
                  <img
                    src={service.imageSrc}
                    alt={service.title}
                    className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-lg font-semibold tracking-tight text-gray-900 dark:text-white">
                    {service.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                    {service.tagline}
                  </p>
                  <div className="mt-5 flex items-center gap-1 text-sm font-medium text-gray-900 dark:text-white">
                    Learn more
                    <span
                      className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
