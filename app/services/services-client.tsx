"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { SERVICES } from "@/lib/site-content";
import { fadeUp } from "@/lib/motion";

export function ServicesPageClient() {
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
          <motion.h1
            {...fadeUp(0)}
            className="font-heading text-5xl font-normal tracking-tight text-white sm:text-6xl md:text-7xl"
          >
            Services
          </motion.h1>
          <motion.p
            {...fadeUp(0.1)}
            className="mx-auto mt-6 max-w-2xl text-xl text-white/60"
          >
            Integrated accounting, tax, and advisory services sized for the way
            modern businesses grow — from first-year startups to established
            regional companies.
          </motion.p>
        </div>
      </section>

      {/* Card grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, i) => (
              <motion.div key={service.slug} {...fadeUp(i * 0.07)}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-gray-900/50 h-full"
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
                    <h2 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                      {service.title}
                    </h2>
                    <p className="mt-2 flex-1 text-base leading-relaxed text-gray-500 dark:text-gray-400">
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
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
