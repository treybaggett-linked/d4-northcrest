"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const VALUES = [
  {
    title: "Proactive, not reactive",
    description:
      "We reach out to clients when something changes that affects them — not the other way around. A tax law change, an industry development, a deadline approaching: you hear from us first.",
  },
  {
    title: "Plain language, always",
    description:
      "Financial jargon is a barrier, not a credential. We explain every number, every recommendation, and every filing in terms that make sense to someone running a business, not studying for the CPA exam.",
  },
  {
    title: "Same-day responsiveness",
    description:
      "When you have a question or a decision in front of you, waiting three days for an email back is not acceptable. We commit to same-day responses during business hours, every engagement.",
  },
  {
    title: "Long-term thinking",
    description:
      "We are not optimizing for this year's tax bill in isolation. We are helping you build a financially strong business over years — and that requires advisors who think in the same time horizon you do.",
  },
];

const STATS = [
  { value: "18+", label: "Years in practice" },
  { value: "400+", label: "Business clients served" },
  { value: "12", label: "Staff and partners" },
  { value: "6", label: "Industries served" },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 as const },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

export function AboutPageClient() {
  return (
    <div className="flex flex-col">
      {/* Hero band */}
      <section className="relative overflow-hidden bg-gray-950 pt-36 pb-20">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80&auto=format&fit=crop"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/70 to-gray-950" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <Badge variant="outline" className="mb-6 border-white/20 text-white/70">
            Our Story
          </Badge>
          <motion.h1
            {...fadeUp(0)}
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Built on a simple idea: you deserve better.
          </motion.h1>
          <motion.p
            {...fadeUp(0.1)}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/60"
          >
            Northcrest Advisors was founded because the founders believed most
            accounting firms were getting the fundamentals wrong. Not the
            technical work — the relationship.
          </motion.p>
        </div>
      </section>

      {/* Story section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <motion.div {...fadeUp(0)}>
              <h2 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                Why we started Northcrest
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-gray-600 dark:text-gray-400 sm:text-lg">
                <p>
                  Northcrest Advisors grew out of a frustration shared by its
                  founding partners: too many business owners were getting
                  technically correct accounting from firms that never really
                  understood their business. Returns filed. Boxes checked. But
                  no one asking the questions that actually matter for growth,
                  cash flow, and the owner's financial future.
                </p>
                <p>
                  We opened our doors eighteen years ago with a different
                  promise: we would do the technical work at the highest standard,
                  and we would also act as a genuine business partner — someone
                  you could call with a real question and get a real answer the
                  same day.
                </p>
                <p>
                  That promise shaped everything about how we built the firm: the
                  kind of clients we work with, how we price engagements, how we
                  staff our teams, and what we measure as success. Today we serve
                  over four hundred business clients across six industries, and
                  the founding promise has not changed.
                </p>
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.15)}>
              <div className="overflow-hidden rounded-2xl shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=80&auto=format&fit=crop"
                  alt="Northcrest Advisors team in a strategy session"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-y border-gray-100 bg-gray-50 py-16 dark:border-white/10 dark:bg-gray-900/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                {...fadeUp(i * 0.08)}
                className="text-center"
              >
                <div className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & values */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <Badge variant="outline" className="mb-4">
              How We Work
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              The values behind the work
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-gray-500 dark:text-gray-400 sm:text-lg">
              These are not marketing copy. They are the standards we hold
              ourselves to in every client relationship.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value, i) => (
              <motion.div
                key={value.title}
                {...fadeUp(i * 0.08)}
                className="rounded-2xl border border-gray-100 bg-white p-8 dark:border-white/10 dark:bg-gray-900/50"
              >
                <h3 className="mb-3 text-base font-semibold text-gray-900 dark:text-white">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-950 py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.div {...fadeUp(0)}>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to work with a firm that actually shows up?
            </h2>
            <p className="mb-8 text-lg text-white/60">
              Book a free 30-minute consultation. No pressure, no commitment —
              just a conversation about where you are and where you want to go.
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
                <Link href="/team">Meet the team</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
