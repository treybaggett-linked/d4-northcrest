"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { TEAM } from "@/lib/site-content";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 as const },
  transition: { duration: 0.45, delay, ease: "easeOut" as const },
});

export function TeamPageClient() {
  return (
    <div className="flex flex-col">
      {/* Hero band */}
      <section className="bg-gray-950 pt-36 pb-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Badge variant="outline" className="mb-6 border-white/20 text-white/70">
            The People
          </Badge>
          <motion.h1
            {...fadeUp(0)}
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Meet our team
          </motion.h1>
          <motion.p
            {...fadeUp(0.1)}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/60"
          >
            Our advisors bring deep technical expertise and a genuine commitment
            to understanding your business — not just your balance sheet.
          </motion.p>
        </div>
      </section>

      {/* Team grid */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                {...fadeUp(i * 0.06)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-gray-900/50"
              >
                {/* Portrait */}
                <div className="overflow-hidden bg-gray-100 dark:bg-gray-800">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Copy */}
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-base font-semibold text-gray-900 dark:text-white">
                    {member.name}
                  </h2>
                  <p className="mt-0.5 text-sm font-medium text-gray-500 dark:text-gray-400">
                    {member.title}
                  </p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                    {member.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-gray-950 py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.div {...fadeUp(0)}>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Work with advisors who know your name.
            </h2>
            <p className="mb-8 text-lg text-white/60">
              Every Northcrest client has a dedicated advisor relationship.
              Book a consultation and we&apos;ll introduce you to the right person
              for your situation.
            </p>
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
      </section>
    </div>
  );
}
