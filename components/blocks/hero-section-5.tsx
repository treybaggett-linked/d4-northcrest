'use client';

import { Button } from '@/components/ui/button';
import { ProgressiveBlur } from '@/components/ui/progressive-blur';
import { CLIENT_LOGOS } from '@/components/blocks/client-logos';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

// ---------------------------------------------------------------------------
// Logo cloud — CSS keyframe marquee (Task 2 replacement).
//
// WHY CSS over the framer-motion InfiniteSlider:
//   The JS slider recalculates animation duration on every state/key change
//   (hover, resize, loop reset), which produces velocity jumps. A CSS
//   @keyframes animation with `animation-timing-function: linear` is
//   mathematically constant — the browser interpolates a single translateX
//   from 0 to -50% at a fixed rate with no recalculation.
//
// Behaviors:
//   - Constant speed at all times (no speed-up/slow-down).
//   - Full pause on hover via `animation-play-state: paused` (CSS in globals).
//   - Resumes from exact pause position on mouse-leave (browser native).
//   - Seamless loop: the track holds two identical logo sets end-to-end; at
//     -50% the visual is identical to 0%, so the loop snap is invisible.
//   - No load pop: CSS animations start the transform at 0 immediately on
//     first paint — there is no layout-measurement step to wait for.
//   - prefers-reduced-motion: animation: none rule in globals.css makes the
//     track static; logos are visible and readable, just not scrolling.
// ---------------------------------------------------------------------------

// Two sets produce the seamless 50%-loop.
const LOGO_SET_A = CLIENT_LOGOS;
const LOGO_SET_B = CLIENT_LOGOS;

function LogoCloud() {
  return (
    <div className='absolute bottom-0 left-0 right-0 pb-10'>
      <p className='mb-4 text-center text-sm font-medium uppercase tracking-widest text-white/40'>
        Trusted by businesses across the region
      </p>

      {/* Outer wrapper — overflow hidden + hover target for pause */}
      <div className='logo-marquee-wrapper relative overflow-hidden'>
        {/* The track: set A + set B laid end-to-end, total width = 2× one set.
            CSS animates translateX(0) → translateX(-50%) = exactly one set width.
            The loop snap is invisible because both halves are identical.
            SEAM FIX: each logo item carries equal px padding on both sides (20px
            each = 40px inter-logo spacing). This makes spacing symmetric across
            the A→B boundary and the B→A wrap point — flex `gap` only applies
            between items within the row, so using gap creates a missing 20px
            half-gap at the seam. Padding-based spacing is uniform everywhere. */}
        <div className='logo-marquee-track'>
          {LOGO_SET_A.map((logo, i) => (
            <div
              key={`a-${logo.id}-${i}`}
              className='flex shrink-0 items-center opacity-60 transition-opacity duration-200 hover:opacity-90'
              style={{ paddingLeft: '20px', paddingRight: '20px' }}
              aria-label={logo.label}
            >
              {logo.svg}
            </div>
          ))}
          {LOGO_SET_B.map((logo, i) => (
            <div
              key={`b-${logo.id}-${i}`}
              className='flex shrink-0 items-center opacity-60 transition-opacity duration-200 hover:opacity-90'
              style={{ paddingLeft: '20px', paddingRight: '20px' }}
              aria-label={logo.label}
              aria-hidden='true'
            >
              {logo.svg}
            </div>
          ))}
        </div>

        {/* Progressive blur fades edges — sits above the track */}
        <ProgressiveBlur
          direction='left'
          className='pointer-events-none absolute inset-y-0 left-0 w-24'
          blurIntensity={0.3}
        />
        <ProgressiveBlur
          direction='right'
          className='pointer-events-none absolute inset-y-0 right-0 w-24'
          blurIntensity={0.3}
        />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Hero section — no longer includes its own nav (SiteNavbar in layout handles it)
// ---------------------------------------------------------------------------
export function HeroSection() {
  return (
    <section className='relative min-h-screen overflow-hidden bg-black'>
      {/* Full-bleed background image */}
      <img
        src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80&auto=format&fit=crop'
        alt=''
        aria-hidden='true'
        className='absolute inset-0 h-full w-full object-cover opacity-30 invert-0'
      />

      {/* Dark gradient overlay for text legibility */}
      <div className='absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80' />

      {/* Main hero content — pt accounts for fixed navbar height */}
      <div className='relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center pt-20'>
        <div className='mx-auto max-w-4xl'>
          <h1 className='mb-6 font-heading text-5xl font-normal leading-none tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl'>
            Accounting that moves your business forward.
          </h1>
          <p className='mx-auto mb-10 max-w-2xl text-xl text-white/70 sm:text-2xl'>
            Tax, bookkeeping, and advisory services built for growing businesses
            that need a financial partner, not just a number cruncher.
          </p>
          <div className='flex flex-col items-center gap-4 sm:flex-row sm:justify-center'>
            <Button
              size='lg'
              className='bg-white text-black hover:bg-white/90'
              asChild
            >
              <Link href='/contact'>
                Book a Consultation
                <ChevronRight className='ml-1 h-5 w-5' />
              </Link>
            </Button>
            <Button
              size='lg'
              variant='outline'
              className='border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white'
              asChild
            >
              <Link href='/services'>Explore Services</Link>
            </Button>
          </div>
        </div>

        {/* Logo cloud */}
        <LogoCloud />
      </div>
    </section>
  );
}
