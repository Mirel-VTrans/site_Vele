"use client";

/**
 * SectionHeader
 *
 * Reusable section header used across all major page sections
 * (About, Services, Stats, Partners, CTABanner).
 *
 * Renders three stacked elements:
 *   1. Overline — small accented label with a decorative separator
 *   2. Headline — large Bebas Neue title, accepts ReactNode for styled spans
 *   3. Description — optional body paragraph
 *
 * Supports two alignment modes:
 *   - "left"   → separator line + label, headline left-aligned (default)
 *   - "center" → dashes flanking the label, headline centered (used in Stats)
 *
 * Each element animates individually when `inView` becomes true.
 * The parent component controls the inView flag via Framer Motion's useInView.
 */

import { motion } from "framer-motion";

/** Props for the SectionHeader component */
interface SectionHeaderProps {
  /** Small uppercase label displayed above the headline (e.g. "What We Offer") */
  overline: string;
  /**
   * Main section title. Accepts ReactNode so callers can embed
   * styled spans (gradient-text, text-stroke, etc.) directly:
   *   headline={<>OUR <span className="text-stroke">SERVICES</span></>}
   */
  headline: React.ReactNode;
  /** Optional descriptive paragraph rendered below the headline */
  description?: string;
  /** Controls whether entrance animations play. Passed from parent's useInView. */
  inView: boolean;
  /**
   * Horizontal alignment of all header elements.
   * - "left"   → used in section intros (About, Services, Partners)
   * - "center" → used in full-width sections (Stats, CTABanner)
   */
  align?: "left" | "center";
  /** Extra Tailwind classes applied to the wrapper div (e.g. margin-bottom) */
  className?: string;
  /** Extra Tailwind classes applied to the description paragraph (e.g. max-w-lg) */
  descriptionClassName?: string;
}

export default function SectionHeader({
  overline,
  headline,
  description,
  inView,
  align = "left",
  className = "",
  descriptionClassName = "",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div className={className}>

      {/*
       * Overline row: decorative separator + label.
       * Left mode:   [───] LABEL
       * Center mode: [──] LABEL [──]
       */}
      <motion.div
        initial={{ opacity: 0, x: isCenter ? 0 : -20, y: isCenter ? 20 : 0 }}
        animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className={`flex items-center gap-3 mb-5 ${isCenter ? "justify-center" : ""}`}
      >
        {/* Left separator (always shown) or left dash (center mode) */}
        {isCenter ? (
          <div className="w-8 h-px bg-peach/40" />
        ) : (
          <div className="separator" />
        )}

        <span className="text-peach text-xs tracking-[0.25em] uppercase font-medium">
          {overline}
        </span>

        {/* Right dash — only in center mode */}
        {isCenter && <div className="w-8 h-px bg-peach/40" />}
      </motion.div>

      {/* Main headline — Bebas Neue, large display size */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`font-heading text-6xl md:text-8xl text-fg tracking-wide leading-none mb-6 ${isCenter ? "text-center" : ""}`}
        style={{ fontFamily: "var(--font-bebas), sans-serif" }}
      >
        {headline}
      </motion.h2>

      {/* Optional description — only rendered when provided */}
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`text-fg-45 leading-relaxed ${isCenter ? "text-center mx-auto" : ""} ${descriptionClassName}`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
