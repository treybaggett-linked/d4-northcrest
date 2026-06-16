"use client"
import { TestimonialCarousel, type Testimonial } from "@/components/ui/testimonial"

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Marcus Webb",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    description:
      "Northcrest identified $18,000 in deductions we had been missing for three years. Their proactive planning approach made tax season feel manageable for the first time.",
  },
  {
    id: 2,
    name: "Sandra Okonkwo",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    description:
      "We switched to Northcrest after our books were a mess from rapid growth. Within two months our financials were clean, current, and actually useful for decision-making.",
  },
  {
    id: 3,
    name: "Daniel Ferris",
    avatar: "https://randomuser.me/api/portraits/men/61.jpg",
    description:
      "Their advisors respond the same day, every time. For a business owner who moves fast, that responsiveness is worth as much as the tax savings.",
  },
  {
    id: 4,
    name: "Priya Nair",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    description:
      "Northcrest handled our multi-state filing complexity without missing a beat. I finally feel like we have a firm that understands how our business actually works.",
  },
  {
    id: 5,
    name: "James Calloway",
    avatar: "https://randomuser.me/api/portraits/men/85.jpg",
    description:
      "Straightforward pricing, no surprise invoices, and they explained every line on our return. That transparency alone set them apart from every firm we interviewed.",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-32 bg-gray-50 dark:bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl font-normal tracking-tight text-gray-900 dark:text-foreground sm:text-5xl">
            What our clients say
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-muted-foreground">
            Real results from business owners who trust Northcrest with their finances.
          </p>
        </div>
        <TestimonialCarousel testimonials={testimonials} showArrows showDots />
      </div>
    </section>
  )
}
