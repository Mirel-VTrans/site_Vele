"use client";

/**
 * ServiceCard
 *
 * Renders a single card in the Services grid section.
 *
 * Layout (top → bottom):
 *   1. Tag overline  — small uppercase label (e.g. "Regional Transport")
 *   2. Icon row      — service icon on the left, hover arrow on the right
 *   3. Title         — full card width, so long German compound words
 *                      (e.g. "Temperaturtransport") never overflow the icon row
 *   4. Description   — short paragraph with service details
 *   5. Feature grid  — 2-column bullet list, pinned to card bottom via mt-auto
 *
 * Animation: slides up and fades in via Framer Motion when the card
 * scrolls into the viewport (IntersectionObserver, fires once).
 *
 * i18n: reads all text from LanguageContext using the service `key`
 * (e.g. key="temperature" → "services.temperature.tag", etc.)
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { ServiceConfig } from "@/lib/data/services";

/** Props received from the parent Services grid */
interface ServiceCardProps {
  /** Service configuration object (key, icon component, accent colour) */
  service: ServiceConfig;
  /** Zero-based card position — used to stagger the entrance animation */
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const ref = useRef(null);

  // Trigger entrance animation once the card enters the viewport
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const { t } = useLanguage();
  const { key, icon: Icon, accent } = service;

  // Resolve i18n strings for this service key.
  // The cast is needed because the key is dynamic, not a literal TranslationKey.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tt = (k: string) => t(k as any);
  const tag      = tt(`services.${key}.tag`);
  const title    = tt(`services.${key}.title`);
  const desc     = tt(`services.${key}.desc`);
  // Features are stored as a pipe-separated string in translations.
  // Pipe ("|") is used instead of comma (",") to avoid conflicts with
  // German decimal notation (e.g. "3,5t") which would split incorrectly.
  const features = tt(`services.${key}.features`).split("|");

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="service-card relative overflow-hidden group cursor-pointer"
    >
      {/* Subtle noise texture overlay — adds tactile depth to the card surface */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "150px 150px",
        }}
      />

      {/* Animated corner lines — grow to full edge on hover */}
      <div className="absolute top-0 left-0 w-16 h-16 overflow-hidden">
        <div
          className="absolute top-0 left-0 w-px h-12 transition-all duration-500 group-hover:h-full"
          style={{ background: accent, opacity: 0.6 }}
        />
        <div
          className="absolute top-0 left-0 h-px w-12 transition-all duration-500 group-hover:w-full"
          style={{ background: accent, opacity: 0.6 }}
        />
      </div>

      {/* Radial glow — visible only on hover, emanates from top-left */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[16px]"
        style={{ background: `radial-gradient(circle at 20% 20%, ${accent}08 0%, transparent 60%)` }}
      />

      <div className="relative p-8 lg:p-10 h-full flex flex-col">

        {/* Tag overline — small category label above the icon */}
        <span
          className="text-[10px] tracking-[0.25em] uppercase font-medium mb-5"
          style={{ color: `${accent}99` }}
        >
          {tag}
        </span>

        {/*
         * Icon + arrow row (separate from title).
         * Keeping icon and title on DIFFERENT rows ensures long German
         * compound words (e.g. "Temperaturtransport", 19 chars) get full
         * card width and never overflow or push the layout off-alignment.
         */}
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-12 h-12 flex items-center justify-center rounded-xl border transition-colors duration-300"
            style={{ background: `${accent}12`, borderColor: `${accent}25` }}
          >
            <Icon size={22} style={{ color: accent }} />
          </div>

          {/* Arrow icon — appears only on hover as a subtle interaction cue */}
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <ArrowUpRight size={20} style={{ color: accent }} />
          </div>
        </div>

        {/*
         * Service title — full card width.
         * text-3xl (30 px) keeps long German titles (≈ 275 px) within the
         * available card width (≈ 325 px at lg) without wrapping or clipping.
         */}
        <h3
          className="font-heading text-3xl text-fg tracking-wide leading-tight mb-6"
          style={{ fontFamily: "var(--font-bebas), sans-serif" }}
        >
          {title}
        </h3>

        {/* Short description — max-w-lg prevents overly wide lines on large screens */}
        <p className="text-fg-45 text-sm leading-relaxed mb-8 max-w-lg">{desc}</p>

        {/*
         * Feature list — 2-column grid.
         * mt-auto pushes this block to the card bottom so all cards in a row
         * maintain equal visual weight regardless of description length.
         */}
        <div className="mt-auto grid grid-cols-2 gap-2">
          {features.map((feat) => (
            <div key={feat} className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full" style={{ background: accent }} />
              <span className="text-fg-35 text-xs tracking-wide">{feat}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
