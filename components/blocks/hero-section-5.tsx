'use client';

import { Button } from '@/components/ui/button';
import { ProgressiveBlur } from '@/components/ui/progressive-blur';
import { InfiniteSlider } from '@/components/ui/infinite-slider';
import { CLIENT_LOGOS } from '@/components/blocks/client-logos';
import { ChevronRight, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

// ---------------------------------------------------------------------------
// Logo wordmark
// ---------------------------------------------------------------------------
function Logo() {
  return (
    <span className='text-lg font-semibold tracking-tight text-white'>
      Northcrest Advisors
    </span>
  );
}

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------
const NAV_LINKS = ['Services', 'Industries', 'About', 'Insights'];

function HeroHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/70 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className='mx-auto flex max-w-7xl items-center justify-between px-6 py-4'>
        {/* Wordmark */}
        <Logo />

        {/* Desktop nav */}
        <nav className='hidden items-center gap-8 md:flex'>
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href='#'
              className='text-sm text-white/80 transition-colors hover:text-white'
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className='hidden items-center gap-3 md:flex'>
          <Button
            variant='outline'
            size='sm'
            className='border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white'
          >
            Client Portal
          </Button>
          <Button
            size='sm'
            className='bg-white text-black hover:bg-white/90'
          >
            Book a Consult
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className='text-white md:hidden'
          onClick={() => setMenuOpen((v) => !v)}
          aria-label='Toggle menu'
        >
          {menuOpen ? <X className='h-6 w-6' /> : <Menu className='h-6 w-6' />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className='border-t border-white/10 bg-black/90 px-6 py-4 md:hidden'>
          <nav className='flex flex-col gap-4'>
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href='#'
                className='text-sm text-white/80 hover:text-white'
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </a>
            ))}
          </nav>
          <div className='mt-4 flex flex-col gap-3'>
            <Button
              variant='outline'
              className='w-full border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white'
            >
              Client Portal
            </Button>
            <Button className='w-full bg-white text-black hover:bg-white/90'>
              Book a Consult
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

// ---------------------------------------------------------------------------
// Logo cloud — InfiniteSlider (JS, framer-motion) with load-pop fix.
//
// Load-pop problem: InfiniteSlider uses react-use-measure to get the track
// width before it can calculate the animation range. On first paint the width
// is 0, so the animation starts from the wrong position and you see a jump.
//
// Fix: mount a local `ready` flag that flips to true after the first
// requestAnimationFrame tick (by which point the browser has laid out the
// component and react-use-measure will have fired with a real width).
// The slider wrapper stays opacity-0 until `ready` is true, then transitions
// to opacity-100. The user sees nothing until the slider is already moving.
//
// Logo repetition: CLIENT_LOGOS has 7 entries. InfiniteSlider duplicates
// children once internally, giving 14 items. At ~130 px average width + 40 px
// gap that's ~2,380 px — well above any viewport. The wrap seam is always
// off-screen. We pass the array three times as children so InfiniteSlider's
// internal duplication produces 6× — 42 items, ~7,140 px — absolute
// overkill but guarantees the seam is never visible on any screen.
//
// prefers-reduced-motion: InfiniteSlider uses framer-motion's `animate`
// which automatically halts when the OS reduced-motion preference is set,
// because framer-motion respects the prefers-reduced-motion media query by
// reducing/disabling its animations by default in that mode.
// ---------------------------------------------------------------------------

// Three copies fed as children → InfiniteSlider duplicates once → 6× logos.
const LOGO_ITEMS = [...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS];

function LogoCloud() {
  // Hide the slider until the browser has had a chance to measure widths,
  // preventing the pre-measurement pop/jump on initial paint.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const raf = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className='absolute bottom-0 left-0 right-0 pb-10'>
      <p className='mb-4 text-center text-xs font-medium uppercase tracking-widest text-white/40'>
        Trusted by businesses across the region
      </p>

      {/* Outer container — relative so ProgressiveBlur overlays correctly */}
      <div className='relative'>
        {/* Slider fades in once widths are measured — eliminates load pop */}
        <div
          className='transition-opacity duration-300'
          style={{ opacity: ready ? 1 : 0 }}
        >
          <InfiniteSlider
            gap={40}
            duration={40}
            durationOnHover={80}
            className='w-full'
          >
            {LOGO_ITEMS.map((logo, i) => (
              <div
                key={`${logo.id}-${i}`}
                className='flex shrink-0 items-center opacity-60 transition-opacity duration-200 hover:opacity-90'
                aria-label={logo.label}
              >
                {logo.svg}
              </div>
            ))}
          </InfiniteSlider>
        </div>

        {/* Progressive blur fades edges — sits above the slider */}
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
// Hero section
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

      {/* Nav */}
      <HeroHeader />

      {/* Main hero content */}
      <div className='relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center'>
        <div className='mx-auto max-w-4xl'>
          <h1 className='mb-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl'>
            Accounting that moves your business forward.
          </h1>
          <p className='mx-auto mb-10 max-w-2xl text-lg text-white/70 sm:text-xl'>
            Tax, bookkeeping, and advisory services built for growing businesses
            that need a financial partner, not just a number cruncher.
          </p>
          <div className='flex flex-col items-center gap-4 sm:flex-row sm:justify-center'>
            <Button
              size='lg'
              className='bg-white text-black hover:bg-white/90'
            >
              Book a Consultation
              <ChevronRight className='ml-1 h-5 w-5' />
            </Button>
            <Button
              size='lg'
              variant='outline'
              className='border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white'
            >
              Explore Services
            </Button>
          </div>
        </div>

        {/* Logo cloud */}
        <LogoCloud />
      </div>
    </section>
  );
}
