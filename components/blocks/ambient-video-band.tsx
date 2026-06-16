'use client';

/**
 * AmbientVideoBand — Task 1: forward-thinking motion section.
 *
 * Placement rationale: inserted between the Feature108 (what-we-do tabs) and
 * Testimonials. It acts as a visual pause / tonal shift — the visitor has read
 * what the firm does, now this band reinforces WHY (the forward-looking
 * advisory angle) before they hit social proof.
 *
 * Video asset: /public/video/advisor-band.mp4 — produced by Al (AI visual media).
 * 1920×1080, 12-second seamless loop, 703 KB, no audio, faststart.
 * Motion weighted center-right; scrim is heavier on the left (text side),
 * lighter on the right so the motion reads through clearly.
 *
 * Reduced-motion: the <video> element is wrapped in a CSS media query via
 * a Tailwind variant. On reduced-motion the video element is hidden entirely;
 * the section shows only the poster image as a static background, so the
 * content remains fully readable with no motion at all.
 *
 * Mobile performance: the <video> is hidden on screens narrower than 640px
 * (sm breakpoint). The poster image shows as a CSS background on the section
 * itself, so mobile users get the visual context without downloading the video.
 *
 * Typography: Instrument Serif headings / Inter body — matches the site
 * design system defined in globals.css.
 *
 * Entrance animation: uses the site's shared fadeUp pattern from lib/motion.ts
 * so it enters consistently with every other section.
 */

import { motion } from 'framer-motion';
import { fadeUp } from '@/lib/motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function AmbientVideoBand() {
  return (
    <section
      className='ambient-video-band relative min-h-[420px] sm:min-h-[500px] flex items-center overflow-hidden bg-[#060d1f]'
      style={{
        // Poster image as CSS background — always visible, is the mobile fallback.
        // On desktop the <video> element sits on top and covers this.
        backgroundImage: 'url(/video/advisor-band-poster.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* ----------------------------------------------------------------
          Ambient video — hidden on mobile (poster shows via section bg).
          Hidden for prefers-reduced-motion via the motion-reduce Tailwind
          variant, which maps to @media (prefers-reduced-motion: reduce).
          autoPlay muted loop playsInline is the correct quad for ambient
          background video per HTML spec and iOS Safari requirements.
      ---------------------------------------------------------------- */}
      <video
        className='motion-reduce:hidden hidden sm:block absolute inset-0 w-full h-full object-cover opacity-90'
        autoPlay
        muted
        loop
        playsInline
        poster='/video/advisor-band-poster.jpg'
        aria-hidden='true'
      >
        <source src='/video/advisor-band.mp4' type='video/mp4' />
      </video>

      {/* Dark gradient scrim — ensures text legibility over any video frame.
          Kept lighter than before so the video motion reads through clearly.
          Left half (where text sits) stays legible; right half opens up so the
          light-band movement is unmistakably visible. */}
      <div className='absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/10' />
      <div className='absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/25' />

      {/* Content */}
      <div className='relative z-10 w-full px-6 py-20 sm:py-28'>
        <div className='mx-auto max-w-6xl'>
          <motion.div
            {...fadeUp(0)}
            className='max-w-2xl'
          >
            {/* Eyebrow label */}
            <p className='mb-4 text-sm font-medium uppercase tracking-widest text-white/50'>
              The Northcrest Difference
            </p>

            {/* Headline — Instrument Serif, matches site heading style */}
            <h2 className='mb-6 font-heading text-4xl font-normal leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl'>
              Advisory built for what comes next.
            </h2>

            {/* Body — Inter, white/75 opacity matches hero body style */}
            <p className='mb-8 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl'>
              The firms that outperform aren&apos;t reacting to their numbers &mdash; they&apos;re
              using them to see around corners. Northcrest keeps you three steps ahead.
            </p>

            {/* CTA */}
            <Button
              size='lg'
              className='gap-2 bg-white text-black hover:bg-white/90'
              asChild
            >
              <Link href='/contact'>
                Talk to an advisor
                <ArrowRight className='h-4 w-4' />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
