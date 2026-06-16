"use client";

import { motion } from "framer-motion";
import { Feature108 } from "@/components/blocks/shadcnblocks-com-feature108";
import { AmbientVideoBand } from "@/components/blocks/ambient-video-band";
import { TestimonialsSection } from "@/components/blocks/testimonials-section";
import { CtaCard } from "@/components/ui/call-to-action-cta";
import { fadeUp } from "@/lib/motion";

/**
 * Below-hero sections for the home page — each section fades + slides up into
 * view as the visitor scrolls past the hero. The HeroSection itself stays
 * completely untouched in the server component (app/page.tsx).
 *
 * CtaCard already has its own internal framer-motion whileInView animation,
 * so we only wrap it with a lightweight entrance for the outer section element
 * rather than duplicating its internal stagger.
 */
export function HomeSectionsClient() {
  return (
    <>
      {/* Feature108 — tabs feature section */}
      <motion.div {...fadeUp(0)}>
        <Feature108 />
      </motion.div>

      {/* Ambient video band — forward-looking advisory statement */}
      <AmbientVideoBand />

      {/* Testimonials */}
      <motion.div {...fadeUp(0)}>
        <TestimonialsSection />
      </motion.div>

      {/* CTA — CtaCard has its own internal whileInView stagger; we just
          reveal the outer section container so it appears consistently */}
      <motion.section
        {...fadeUp(0)}
        className="py-24 px-4"
      >
        <div className="mx-auto max-w-6xl px-4">
          <CtaCard
            imageSrc="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600&q=80"
            title="Ready to take control of your finances?"
            description="Book a free 30-minute consultation with a Northcrest advisor. We'll review your current position, identify gaps, and map a clear path forward — no obligation."
            inputPlaceholder="Your work email"
            buttonText="Book a Consultation"
            ctaHref="/contact"
          />
        </div>
      </motion.section>
    </>
  );
}
