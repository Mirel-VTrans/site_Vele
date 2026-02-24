"use client";

/**
 * Hero
 *
 * Full-viewport opening section of the page.
 *
 * Visual layers (bottom → top):
 *   1. Grain overlay + grid background (via CSS classes on <section>)
 *   2. Three ambient radial glows (peach, lavender, purple)
 *   3. Four animated SVG route lines with pulsing dots
 *   4. Corner decorative lines (top-left + bottom-right)
 *   5. Main content (badge → headline → subtitle → description → CTAs)
 *   6. Stats row (three key metrics)
 *   7. Scroll indicator (bottom-right, bouncing chevron)
 *
 * Animations: all major elements use Framer Motion with sequenced delays
 * so the page "builds up" over ~2 seconds after load.
 *
 * The animated subtitle words and stat values come from i18n strings
 * with comma-separated values that are split into arrays here.
 */

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Truck } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

/**
 * Fixed accent colours cycled across the animated subtitle words.
 * Words at index 0, 3, 6… use a muted foreground tint; others cycle through these.
 */
const WORD_COLORS = ["#FADFD2", "#DEBEEF", "#C6DECF"];

export default function Hero() {
  const { t } = useLanguage();

  /**
   * Smooth-scrolls the viewport to the target section.
   * @param href - CSS selector (e.g. "#contact")
   */
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  // Subtitle words — stored as pipe-separated string in translations.
  // Pipe ("|") is used as separator for consistency with other list strings
  // (bullets, features) which require "|" to avoid German decimal comma conflicts.
  const subtitleWords = t("hero.subtitle.words").split("|");

  // Stat cards shown at the bottom of the hero
  const stats = [
    { value: t("hero.stat1.value"), label: t("hero.stat1.label"), color: "#FADFD2" },
    { value: t("hero.stat2.value"), label: t("hero.stat2.label"), color: "#DEBEEF" },
    { value: t("hero.stat3.value"), label: t("hero.stat3.label"), color: "#C6DECF" },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden grain-overlay grid-bg"
    >
      {/* ── Layer 1: Ambient radial glows ── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top-left peach glow */}
        <div
          className="absolute top-1/4 left-1/4 w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(250,223,210,0.07) 0%, transparent 70%)" }}
        />
        {/* Bottom-right lavender glow */}
        <div
          className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(222,190,239,0.06) 0%, transparent 70%)" }}
        />
        {/* Centre-right purple glow */}
        <div
          className="absolute top-1/2 right-1/3 w-[350px] h-[350px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(89,82,156,0.08) 0%, transparent 70%)" }}
        />
      </div>

      {/* ── Layer 2: Animated SVG route lines ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/*
           * Four dashed paths animate using the custom `routeDash` keyframe
           * defined in globals.css (strokeDashoffset 1000 → 0).
           * Each path has a unique delay via the animation shorthand.
           */}
          <path
            d="M-50,200 Q200,100 400,300 T800,250 T1200,350 T1500,200"
            fill="none" stroke="#FADFD2" strokeWidth="1"
            strokeDasharray="15 10" strokeOpacity="0.2"
            style={{ strokeDashoffset: 1000, animation: "routeDash 6s linear infinite" }}
          />
          <path
            d="M-50,500 Q300,400 600,550 T1000,480 T1500,520"
            fill="none" stroke="#DEBEEF" strokeWidth="0.8"
            strokeDasharray="10 15" strokeOpacity="0.18"
            style={{ strokeDashoffset: 1000, animation: "routeDash 8s linear infinite 1s" }}
          />
          <path
            d="M300,-50 Q350,200 280,400 T320,700 T300,950"
            fill="none" stroke="#C6DECF" strokeWidth="0.7"
            strokeDasharray="8 12" strokeOpacity="0.14"
            style={{ strokeDashoffset: 1000, animation: "routeDash 10s linear infinite 2s" }}
          />
          <path
            d="M1200,100 Q1000,300 800,400 T400,500 T-50,650"
            fill="none" stroke="#59529C" strokeWidth="0.8"
            strokeDasharray="12 8" strokeOpacity="0.18"
            style={{ strokeDashoffset: 1000, animation: "routeDash 7s linear infinite 3s" }}
          />

          {/* Pulsing dots at route intersections — SVG SMIL animation */}
          <circle cx="400" cy="300" r="3" fill="#FADFD2" fillOpacity="0.5">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="800" cy="250" r="3" fill="#DEBEEF" fillOpacity="0.4">
            <animate attributeName="opacity" values="0.4;0.9;0.4" dur="3s" begin="1s" repeatCount="indefinite" />
          </circle>
          <circle cx="1200" cy="350" r="3" fill="#C6DECF" fillOpacity="0.4">
            <animate attributeName="opacity" values="0.4;0.9;0.4" dur="3s" begin="2s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>

      {/* ── Layer 3: Corner decorative lines ── */}
      <div className="absolute top-20 left-0 w-32 h-px bg-gradient-to-r from-peach/50 to-transparent" />
      <div className="absolute top-20 left-0 w-px h-32 bg-gradient-to-b from-peach/50 to-transparent" />
      <div className="absolute bottom-20 right-0 w-32 h-px bg-gradient-to-l from-lavsoft/50 to-transparent" />
      <div className="absolute bottom-20 right-0 w-px h-32 bg-gradient-to-t from-lavsoft/50 to-transparent" />

      {/* ── Main content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-20">

        {/* Badge / overline — first element to appear (delay 0.2s) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-3 mb-8"
        >
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-peach/25"
            style={{ background: "rgba(250,223,210,0.07)" }}
          >
            {/* Pulsing dot — dot-pulse keyframe defined in globals.css */}
            <div className="w-1.5 h-1.5 rounded-full bg-peach dot-pulse" />
            <span className="text-peach text-xs font-medium tracking-[0.2em] uppercase">
              {t("hero.badge")}
            </span>
          </div>
        </motion.div>

        {/* Two-line headline */}
        <div className="mb-8">
          {/* Line 1: solid text */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-heading text-[14vw] sm:text-[12vw] md:text-[10vw] lg:text-[9rem] xl:text-[10rem] leading-none tracking-wider text-fg mb-2"
            style={{ fontFamily: "var(--font-bebas), sans-serif" }}
          >
            {t("hero.headline1")}
          </motion.h1>

          {/* Line 2: text-stroke word + gradient word */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="font-heading text-[14vw] sm:text-[12vw] md:text-[10vw] lg:text-[9rem] xl:text-[10rem] leading-none tracking-wider"
            style={{ fontFamily: "var(--font-bebas), sans-serif" }}
          >
            {/* text-stroke: transparent fill + coloured outline */}
            <span className="text-stroke">{t("hero.headline2.stroke")}</span>{" "}
            {/* gradient-text-full: full brand gradient from cream to purple */}
            <span className="gradient-text-full">{t("hero.headline2.gradient")}</span>
          </motion.h1>
        </div>

        {/*
         * Animated subtitle — comma-separated words stagger in individually.
         * Every 3rd word (i % 3 === 0) uses a muted foreground tint;
         * the others cycle through WORD_COLORS.
         */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap gap-2 mb-10 max-w-2xl"
        >
          {subtitleWords.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.7 + i * 0.08 }}
              className="text-lg md:text-xl font-light tracking-wide"
              style={{
                color:
                  i % 3 === 0
                    ? "color-mix(in srgb, var(--foreground) 45%, transparent)"
                    : WORD_COLORS[i % 3],
              }}
            >
              {word}
            </motion.span>
          ))}
        </motion.div>

        {/* Short description paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="text-fg-45 text-base md:text-lg max-w-lg mb-12 leading-relaxed font-light"
        >
          {t("hero.description")}
        </motion.p>

        {/* CTA buttons — primary (contact) + secondary (services) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="flex flex-wrap gap-5"
        >
          <button onClick={() => go("#contact")} className="btn-primary group">
            <Truck size={17} />
            {t("hero.cta.primary")}
            {/* Arrow nudges right on hover — group-hover used on parent button */}
            <ArrowRight
              size={15}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </button>
          <button onClick={() => go("#services")} className="btn-secondary">
            {t("hero.cta.secondary")}
          </button>
        </motion.div>
      </div>

      {/* ── Stats row (slides up last at delay 1.7s) ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.7 }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-10"
      >
        <div className="flex flex-wrap gap-8 md:gap-0">
          {stats.map((stat, i) => (
            <div key={i} className="flex items-center gap-6">
              {/* Vertical divider between stats — hidden on mobile */}
              {i > 0 && (
                <div
                  className="hidden md:block w-px h-12"
                  style={{ backgroundColor: "var(--steel)" }}
                />
              )}
              <div className={i > 0 ? "md:pl-6" : ""}>
                <div
                  className="font-heading text-4xl tracking-wide"
                  style={{ fontFamily: "var(--font-bebas), sans-serif", color: stat.color }}
                >
                  {stat.value}
                </div>
                <div className="text-fg-35 text-xs tracking-[0.15em] uppercase mt-0.5">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Scroll indicator (bottom-right, appears at delay 2s) ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="absolute bottom-8 right-8 flex flex-col items-center gap-2 z-10"
      >
        {/* Rotated "SCROLL" label */}
        <span className="text-fg-25 text-[10px] tracking-[0.2em] uppercase rotate-90 origin-center mb-4">
          {t("hero.scroll")}
        </span>
        {/* Bouncing chevron — y oscillates 0 → 8 → 0 on a 1.5 s loop */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} style={{ color: "rgba(250,223,210,0.5)" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
