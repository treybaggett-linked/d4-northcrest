"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"
import { BookOpen, Calculator, TrendingUp } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const cn = (...classes: (string | undefined | false | null)[]) =>
  classes.filter(Boolean).join(" ")

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface TabItem {
  value: string
  icon: React.ReactNode
  label: string
  badge: string
  title: string
  description: string
  buttonLabel: string
  buttonHref?: string
  imageSrc: string
  imageAlt: string
}

interface Feature108Props {
  badge?: string
  heading?: string
  description?: string
  tabs?: TabItem[]
}

// ---------------------------------------------------------------------------
// Default content — Northcrest Advisors branding
// ---------------------------------------------------------------------------

const defaultTabs: TabItem[] = [
  {
    value: "tax-strategy",
    icon: <Calculator className="h-auto w-4 shrink-0" />,
    label: "Tax Strategy",
    badge: "Proactive Planning",
    title: "Keep more of what you earn.",
    description:
      "Our tax advisors work year-round — not just at filing time — to identify savings opportunities, structure transactions efficiently, and keep you ahead of regulatory changes before they affect your bottom line.",
    buttonLabel: "Explore Tax Services",
    buttonHref: "/services/tax-planning-preparation",
    imageSrc:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    imageAlt: "Tax advisor reviewing financial documents at a desk",
  },
  {
    value: "bookkeeping-close",
    icon: <BookOpen className="h-auto w-4 shrink-0" />,
    label: "Bookkeeping & Close",
    badge: "Clean Books",
    title: "Always know where you stand.",
    description:
      "From daily transaction categorization to monthly close packages, we deliver accurate, timely books so you can make confident business decisions without waiting on your numbers.",
    buttonLabel: "See How It Works",
    buttonHref: "/services/bookkeeping-accounting",
    imageSrc:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80",
    imageAlt: "Team collaborating around financial reports in a modern office",
  },
  {
    value: "advisory-cfo",
    icon: <TrendingUp className="h-auto w-4 shrink-0" />,
    label: "Advisory & CFO",
    badge: "Strategic Guidance",
    title: "A partner in every decision.",
    description:
      "Our fractional CFO and advisory services give growing businesses access to senior financial leadership — budgeting, forecasting, capital planning, and board-ready reporting — without the full-time cost.",
    buttonLabel: "Meet Our Advisors",
    buttonHref: "/team",
    imageSrc:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80",
    imageAlt: "Senior advisor in a strategic planning meeting with a client",
  },
]

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function Feature108({
  badge = "What We Do",
  heading = "Built around how your business actually runs",
  description =
    "Northcrest Advisors delivers integrated accounting, tax, and advisory services sized for the way modern businesses grow.",
  tabs = defaultTabs,
}: Feature108Props) {
  return (
    <section className="py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-12 flex flex-col items-center gap-4 text-center">
          <Badge variant="outline">{badge}</Badge>
          <h2 className="font-heading text-4xl font-normal tracking-tight sm:text-5xl lg:text-6xl">
            {heading}
          </h2>
          <p className="max-w-2xl text-lg text-muted-foreground sm:text-xl">
            {description}
          </p>
        </div>

        {/* Tabs */}
        <TabsPrimitive.Root
          defaultValue={tabs[0]?.value}
          className="flex flex-col gap-8"
        >
          {/* Tab list */}
          <TabsPrimitive.List className="flex flex-wrap items-center justify-center gap-2 rounded-none border-b border-border pb-0">
            {tabs.map((tab) => (
              <TabsPrimitive.Trigger
                key={tab.value}
                value={tab.value}
                className={cn(
                  "inline-flex items-center gap-2 rounded-none border-b-2 border-transparent px-4 py-3 text-base font-medium text-muted-foreground transition-colors",
                  "hover:text-foreground",
                  "data-[state=active]:border-primary data-[state=active]:text-foreground",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                )}
              >
                {tab.icon}
                {tab.label}
              </TabsPrimitive.Trigger>
            ))}
          </TabsPrimitive.List>

          {/* Tab panels */}
          {tabs.map((tab) => (
            <TabsPrimitive.Content
              key={tab.value}
              value={tab.value}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 lg:items-center">
                {/* Left: copy */}
                <div className="flex flex-col gap-5">
                  <Badge className="w-fit" variant="outline">
                    {tab.badge}
                  </Badge>
                  <h3 className="font-heading text-3xl font-normal tracking-tight sm:text-4xl">
                    {tab.title}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed sm:text-xl">
                    {tab.description}
                  </p>
                  <div>
                    {tab.buttonHref ? (
                      <Button size="lg" asChild>
                        <Link href={tab.buttonHref}>{tab.buttonLabel}</Link>
                      </Button>
                    ) : (
                      <Button size="lg">{tab.buttonLabel}</Button>
                    )}
                  </div>
                </div>

                {/* Right: image */}
                <div className="overflow-hidden rounded-xl border border-border shadow-sm">
                  <img
                    src={tab.imageSrc}
                    alt={tab.imageAlt}
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </TabsPrimitive.Content>
          ))}
        </TabsPrimitive.Root>
      </div>
    </section>
  )
}
