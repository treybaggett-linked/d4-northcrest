/**
 * Shared motion helpers — used across About, Team, Services, Industries,
 * Insights, and Home pages to keep entrance animations consistent sitewide.
 *
 * Pattern: fade + upward slide, with an optional stagger delay.
 * framer-motion respects `prefers-reduced-motion` automatically — when the OS
 * preference is set, framer-motion reduces/disables its animations without
 * any extra work on our side.
 */

/**
 * Returns framer-motion props for a fade-up entrance triggered when the
 * element scrolls into view.
 *
 * Usage:
 *   <motion.div {...fadeUp(0.1)} />
 *   <motion.h1 {...fadeUp()} />
 */
export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 as const },
  transition: { duration: 0.45, delay, ease: "easeOut" as const },
});
