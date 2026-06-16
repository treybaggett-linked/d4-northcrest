import { HeroSection } from '@/components/blocks/hero-section-5';
import { Feature108 } from '@/components/blocks/shadcnblocks-com-feature108';
import { TestimonialsSection } from '@/components/blocks/testimonials-section';
import { CtaCard } from '@/components/ui/call-to-action-cta';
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
      <HeroSection />
      <Feature108 />
      <TestimonialsSection />
      <section className="py-24 px-4">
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
      </section>
    </main>
  );
}
