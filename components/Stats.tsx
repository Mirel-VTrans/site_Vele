"use client";

/**
 * StatsSection
 *
 * Full-width section that showcases four key company metrics
 * with animated counting numbers.
 *
 * Structure:
 *   - Decorative background (grid, gradient lines, ghost watermark)
 *   - SectionHeader (center-aligned) → overline + headline
 *   - 4-column stat grid (1 col → 2 col → 4 col)
 *     - Each stat: AnimatedCounter + label + description
 *   - Certification badges row at the bottom
 *
 * A single `inView` flag (from the section `ref`) controls both the
 * SectionHeader animation and all AnimatedCounter triggers simultaneously.
 * This ensures counters only start once the section is visible.
 *
 * Stat data is built from i18n strings so it localises automatically
 * when the user switches language.
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

/** Accent colour for each stat card — maps to the brand palette */
const STAT_COLORS = ["#FADFD2", "#DEBEEF", "#C6DECF", "#59529C"] as const;

/** Compliance labels displayed as a badge row below the stat grid */
const CERTIFICATIONS = [
  "ISO 9001:2015 Compliant",
  "Full Cargo Insurance",
  "GPS Fleet Tracking",
  "ADR Certified Transport",
];

export default function StatsSection() {
  const ref = useRef(null);

  // A single observer for the whole section:
  // when 100px of the section is visible, start all counters at once
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const { t } = useLanguage();

  // Build stat objects from i18n — value is parsed to int for AnimatedCounter
  const stats = [
    {
      value: parseInt(t("stats.stat1.value")),
      suffix: t("stats.stat1.suffix"),
      label: t("stats.stat1.label"),
      description: t("stats.stat1.desc"),
    },
    {
      value: parseInt(t("stats.stat2.value")),
      suffix: t("stats.stat2.suffix"),
      label: t("stats.stat2.label"),
      description: t("stats.stat2.desc"),
    },
    {
      value: parseInt(t("stats.stat3.value")),
      suffix: t("stats.stat3.suffix"),
      label: t("stats.stat3.label"),
      description: t("stats.stat3.desc"),
    },
    {
      value: parseInt(t("stats.stat4.value")),
      suffix: t("stats.stat4.suffix"),
      label: t("stats.stat4.label"),
      description: t("stats.stat4.desc"),
    },
  ];

  return (
    <section
      ref={ref}
      id="stats"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "var(--surface)" }}
    >
      {/* Subtle grid overlay — adds depth to the flat background */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Top and bottom gradient separator lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-peach/25 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lavsoft/25 to-transparent" />

      {/*
       * Ghost watermark — "VELE" in huge transparent text behind the content.
       * Uses color-mix to derive a very faint foreground tint that works
       * in both light and dark themes.
       */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span
          className="font-heading text-[20vw] tracking-widest select-none"
          style={{
            fontFamily: "var(--font-bebas), sans-serif",
            color: "color-mix(in srgb, var(--foreground) 2%, transparent)",
          }}
        >
          VELE
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        {/* Centered section header — no description for this section */}
        <SectionHeader
          overline={t("stats.overline")}
          headline={
            <>
              {t("stats.headline")}{" "}
              {/* Gradient word uses the brand accent colours (peach → lavender → mint) */}
              <span className="gradient-text">{t("stats.headline.gradient")}</span>
            </>
          }
          inView={inView}
          align="center"
          className="mb-16 lg:mb-20"
        />

        {/*
         * Stat grid — divided by vertical lines at lg breakpoint.
         * Each cell has a coloured top-bar that appears on hover.
         */}
        {/*
         * gap-4 ensures visible spacing between cards at mobile (1-col) and
         * sm (2×2 grid). At lg we switch to the decorative divide-x lines
         * (thin vertical separators) so lg:gap-0 removes the gap again.
         * Previously divide-y sm:divide-y-0 left the 2×2 sm grid with
         * zero separation, causing rows to visually overlap.
         */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x"
          style={{ borderColor: "var(--steel)" }}
        >
          {stats.map((stat, i) => {
            const color = STAT_COLORS[i];
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 + 0.2 }}
                className="group relative px-8 py-10 lg:py-8 text-center lg:text-left hover:bg-card transition-colors duration-300 rounded-2xl"
                style={{ borderColor: "var(--steel)" }}
              >
                {/* Hover indicator bar — slides in from transparent to coloured */}
                <div
                  className="absolute top-0 left-1/2 lg:left-8 -translate-x-1/2 lg:translate-x-0 w-12 h-0.5 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-full"
                  style={{ backgroundColor: color }}
                />

                {/* Animated number — starts counting when section enters viewport */}
                <div
                  className="font-heading text-6xl lg:text-7xl xl:text-8xl leading-none mb-3 tracking-wide"
                  style={{ fontFamily: "var(--font-bebas), sans-serif", color }}
                >
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} inView={inView} />
                </div>

                <div className="text-fg text-sm font-semibold tracking-wider uppercase mb-2">
                  {stat.label}
                </div>
                <div className="text-fg-35 text-xs leading-relaxed">{stat.description}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Certification badges — fade in after the stat cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-16 flex flex-wrap justify-center gap-8 text-center"
        >
          {CERTIFICATIONS.map((cert) => (
            <div key={cert} className="flex items-center gap-2 text-fg-25 text-xs tracking-wider">
              <div className="w-1 h-1 bg-lavsoft/50 rounded-full" />
              {cert}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
