"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ContentItem } from "@/lib/site-content";

interface DetailPageProps {
  item: ContentItem;
  /** "services" | "industries" — used for breadcrumb back-link */
  section: "services" | "industries";
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" as const },
  }),
};

export function DetailPage({ item, section }: DetailPageProps) {
  const backLabel = section === "services" ? "Services" : "Industries";
  const backHref = `/${section}`;

  return (
    <div className="flex flex-col">
      {/* Hero header band */}
      <section className="relative overflow-hidden bg-gray-950 pt-32 pb-20">
        {/* Background image — subtle, low opacity */}
        <img
          src={item.imageSrc}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/80 to-gray-950" />

        <div className="relative mx-auto max-w-7xl px-6">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-white/50">
              <li>
                <Link href="/" className="hover:text-white/80 transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="select-none">
                /
              </li>
              <li>
                <Link
                  href={backHref}
                  className="hover:text-white/80 transition-colors"
                >
                  {backLabel}
                </Link>
              </li>
              <li aria-hidden="true" className="select-none">
                /
              </li>
              <li className="text-white/80 line-clamp-1">{item.title}</li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <Badge variant="outline" className="mb-6 border-white/20 text-white/70">
                {backLabel}
              </Badge>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="font-heading text-4xl font-normal leading-tight tracking-tight text-white sm:text-5xl md:text-6xl"
              >
                {item.title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-4 text-xl text-white/60"
              >
                {item.tagline}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-8"
              >
                <Button
                  size="lg"
                  className="bg-white text-gray-900 hover:bg-white/90"
                  asChild
                >
                  <Link href="/contact">
                    Book a Consultation
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="overflow-hidden rounded-2xl shadow-2xl"
            >
              <img
                src={item.imageSrc}
                alt={item.title}
                className="aspect-[4/3] w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overview section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="font-heading mb-8 text-3xl font-normal tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                How we approach {item.title.toLowerCase()}
              </h2>
              <div className="space-y-5">
                {item.overview.map((paragraph, i) => (
                  <motion.p
                    key={i}
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="text-lg leading-relaxed text-gray-600 dark:text-gray-400 sm:text-xl"
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>
            </div>

            {/* Highlights sidebar */}
            <div>
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-8 dark:border-white/10 dark:bg-gray-900/50">
                <h3 className="mb-6 text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                  What&apos;s included
                </h3>
                <ul className="space-y-4">
                  {item.highlights.map((highlight, i) => (
                    <motion.li
                      key={i}
                      custom={i}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.2 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gray-400 dark:text-gray-500" />
                      <span className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
                        {highlight}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-gray-950 py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-heading mb-4 text-4xl font-normal tracking-tight text-white sm:text-5xl">
              Ready to get started?
            </h2>
            <p className="mb-8 text-xl text-white/60">
              Book a free 30-minute consultation. We&apos;ll review your situation and
              explain exactly how we can help.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button
                size="lg"
                className="bg-white text-gray-900 hover:bg-white/90"
                asChild
              >
                <Link href="/contact">
                  Book a Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                asChild
              >
                <Link href={backHref}>View all {backLabel}</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
