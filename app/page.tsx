import { HeroSection } from '@/components/blocks/hero-section-5';
import { HomeSectionsClient } from './home-sections-client';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Northcrest Advisors — Accounting, Tax & Advisory',
  description:
    'Tax, bookkeeping, and advisory services built for growing businesses that need a financial partner, not just a number cruncher.',
  openGraph: {
    title: 'Northcrest Advisors — Accounting, Tax & Advisory',
  },
};

export default function Home() {
  return (
    <main>
      {/* Hero — untouched; has its own InfiniteSlider / logo-cloud animations */}
      <HeroSection />

      {/* Below-hero sections — fade + slide up on scroll/arrival */}
      <HomeSectionsClient />
    </main>
  );
}
