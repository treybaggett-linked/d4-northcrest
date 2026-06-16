"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export interface CtaCardProps extends React.HTMLAttributes<HTMLDivElement> {
  imageSrc: string
  title: string
  description: string
  inputPlaceholder?: string
  buttonText?: string
  onButtonClick?: (email: string) => void
  /**
   * When set, the submit button navigates to this href instead of triggering
   * the inline email-capture flow. Use for the homepage CTA pointing to /contact.
   */
  ctaHref?: string
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
}

const CtaCard = React.forwardRef<HTMLDivElement, CtaCardProps>(
  (
    {
      className,
      imageSrc,
      title,
      description,
      inputPlaceholder = "Enter your email",
      buttonText = "Get Started",
      onButtonClick,
      ctaHref,
      ...props
    },
    ref
  ) => {
    const [email, setEmail] = React.useState("")
    const [submitted, setSubmitted] = React.useState(false)

    function handleSubmit(e: React.FormEvent) {
      e.preventDefault()
      if (onButtonClick) {
        onButtonClick(email)
      }
      setSubmitted(true)
    }

    return (
      <div
        ref={ref}
        className={cn("relative w-full overflow-hidden rounded-2xl", className)}
        {...props}
      >
        {/* Full-bleed background image */}
        <img
          src={imageSrc}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Dark overlay — bumped to bg-black/50 for legibility over photo */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Content grid */}
        <motion.div
          className="relative z-10 grid grid-cols-1 gap-10 px-8 py-16 md:grid-cols-2 md:items-center md:gap-16 md:px-16 md:py-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Left column — copy */}
          <motion.div variants={itemVariants} className="flex flex-col gap-4">
            <h2 className="font-heading text-4xl font-normal leading-tight text-white md:text-5xl">
              {title}
            </h2>
            <p className="text-lg leading-relaxed text-white/80">{description}</p>
          </motion.div>

          {/* Right column — form or link CTA */}
          <motion.div variants={itemVariants}>
            {ctaHref ? (
              <Button
                size="lg"
                className="gap-2 bg-white text-gray-900 hover:bg-white/90"
                asChild
              >
                <Link href={ctaHref}>
                  {buttonText}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            ) : submitted ? (
              <p className="text-lg font-medium text-white">
                Thanks — we&apos;ll be in touch shortly.
              </p>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <Input
                  type="email"
                  placeholder={inputPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-white/10 text-white placeholder:text-white/50 border-white/30 focus-visible:ring-white"
                />
                <Button
                  type="submit"
                  className="shrink-0 gap-2 bg-white text-gray-900 hover:bg-white/90"
                >
                  {buttonText}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
            )}
          </motion.div>
        </motion.div>
      </div>
    )
  }
)
CtaCard.displayName = "CtaCard"

export { CtaCard }
