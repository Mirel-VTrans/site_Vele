"use client";

/**
 * FeatureRow
 *
 * Renders one alternating feature row in the About section.
 * Each row consists of a visual card on one side and descriptive text
 * on the other. Even-indexed rows are [visual | text]; odd rows are [text | visual].
 *
 * The component handles four distinct visual cards (one per feature):
 *   index 0 — Company timeline (vertical milestone list)
 *   index 1 — Team overview (2×2 stat grid)
 *   index 2 — Fleet overview (animated bar chart by vehicle type)
 *   index 3 — Quality & certifications (hexagon badge + label grid)
 *
 * All static data (timeline items, team stats, fleet data, certifications)
 * is defined as module-level constants here — they describe the company
 * and are owned by this component.
 *
 * Animation: the visual card slides in from one side while the text block
 * slides in from the opposite side, both triggered by a shared inView flag.
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, Users, Truck, Award } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

/** Icon component for each feature row (index → Lucide icon) */
const FEATURE_ICONS = [Clock, Users, Truck, Award] as const;

/** Accent colour for each feature row (index → hex colour) */
const FEATURE_ACCENTS = ["#FADFD2", "#DEBEEF", "#C6DECF", "#59529C"] as const;

/** Company history milestones shown in feature row 0 */
const TIMELINE_ITEMS = [
  { year: "2012", event: "Founded in Baden-Württemberg" },
  { year: "2015", event: "Expanded to national transport" },
  { year: "2018", event: "Fleet grows to 30+ vehicles" },
  { year: "2021", event: "Partnership with DHL & FedEx" },
  { year: "2025", event: "60+ employees, 8 partners" },
];

/** Department headcount displayed in feature row 1 */
const TEAM_ITEMS = [
  { label: "Drivers",   value: "45+" },
  { label: "Dispatch",  value: "8" },
  { label: "Logistics", value: "5" },
  { label: "Admin",     value: "4" },
];

/**
 * Fleet composition shown in feature row 2.
 * `width` is the filled proportion of the progress bar (CSS percentage string).
 */
const FLEET_ITEMS = [
  { type: "3.5t Van",   count: "15+", width: "35%" },
  { type: "7.5t Truck", count: "12+", width: "55%" },
  { type: "12t Truck",  count: "8+",  width: "70%" },
  { type: "40t Truck",  count: "6+",  width: "100%" },
];

/** Certification badges shown in feature row 3 */
const CERTIFICATIONS = ["Insured", "GPS-Tracked", "ISO Compliant", "ADR Cert."];

/** Props received from the About section */
interface FeatureRowProps {
  /** Zero-based row index (0–3) — determines icon, accent, visual card type, and layout direction */
  index: number;
}

export default function FeatureRow({ index }: FeatureRowProps) {
  const ref = useRef(null);

  // Animate the row once it crosses -80px from the viewport bottom
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const { t } = useLanguage();

  // Layout: even rows → visual left / text right; odd rows → reversed
  const isEven = index % 2 === 0;
  const Icon   = FEATURE_ICONS[index];
  const accent = FEATURE_ACCENTS[index];

  // Build i18n keys dynamically from the row index (1-based: feature1, feature2…)
  const num = index + 1;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tt = (key: string) => t(key as any);
  const tag     = tt(`about.feature${num}.tag`);
  const title   = tt(`about.feature${num}.title`);
  const desc    = tt(`about.feature${num}.desc`);
  // Bullet points are stored as a pipe-separated string in translations.
  // Pipe ("|") is used instead of comma (",") to avoid conflicts with
  // German decimal notation (e.g. "3,5t" or "99,8%") which would be
  // split incorrectly by a comma separator.
  const bullets = tt(`about.feature${num}.bullets`).split("|");

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.5 }}
      className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 lg:gap-20 items-center mb-24 lg:mb-32 last:mb-0`}
    >
      {/* ── Visual card (left or right depending on isEven) ── */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="w-full lg:w-1/2 shrink-0"
      >
        <div
          className="relative w-full min-h-[300px] flex items-center justify-center overflow-hidden rounded-2xl"
          style={{ background: "var(--card)", border: "1px solid var(--steel)" }}
        >
          {/* ── Visual: Company Timeline (index 0) ── */}
          {index === 0 && (
            <div className="p-8 w-full">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full" style={{ background: accent }} />
                <span className="text-xs text-fg-40 font-mono">COMPANY TIMELINE</span>
              </div>
              {TIMELINE_ITEMS.map((item, i) => (
                <div key={item.year} className="flex items-start gap-4 mb-4 last:mb-0">
                  <div className="flex flex-col items-center">
                    {/* Filled dot for each milestone */}
                    <div
                      className="w-3 h-3 rounded-full border-2 shrink-0"
                      style={{ borderColor: accent, background: accent }}
                    />
                    {/* Connector line between dots (hidden after last item) */}
                    {i < TIMELINE_ITEMS.length - 1 && (
                      <div className="w-px h-8" style={{ background: `${accent}40` }} />
                    )}
                  </div>
                  <div className="-mt-0.5">
                    <span className="text-xs font-mono font-bold" style={{ color: accent }}>
                      {item.year}
                    </span>
                    <p className="text-fg-50 text-sm">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── Visual: Team Overview grid (index 1) ── */}
          {index === 1 && (
            <div className="p-8 w-full">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full" style={{ background: accent }} />
                <span className="text-xs text-fg-40 font-mono">TEAM OVERVIEW</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {TEAM_ITEMS.map((item) => (
                  <div
                    key={item.label}
                    className="p-4 rounded-xl text-center"
                    style={{ background: `${accent}08`, border: `1px solid ${accent}20` }}
                  >
                    <div
                      className="font-heading text-3xl mb-1"
                      style={{ fontFamily: "var(--font-bebas), sans-serif", color: accent }}
                    >
                      {item.value}
                    </div>
                    <div className="text-fg-40 text-xs tracking-wider uppercase">{item.label}</div>
                  </div>
                ))}
              </div>
              {/* Divider with total count label */}
              <div className="mt-4 flex items-center gap-2">
                <div className="flex-1 h-px" style={{ background: "var(--steel)" }} />
                <span className="text-[10px] text-fg-20 font-mono">60+ TOTAL</span>
                <div className="flex-1 h-px" style={{ background: "var(--steel)" }} />
              </div>
            </div>
          )}

          {/* ── Visual: Fleet bar chart (index 2) ── */}
          {index === 2 && (
            <div className="p-8 w-full">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full" style={{ background: accent }} />
                <span className="text-xs text-fg-40 font-mono">FLEET OVERVIEW</span>
              </div>
              {FLEET_ITEMS.map((v, i) => (
                <div key={v.type} className="mb-4 last:mb-0">
                  <div className="flex justify-between mb-1.5">
                    <span className="text-fg-50 text-xs">{v.type}</span>
                    <span className="text-xs font-mono" style={{ color: accent }}>{v.count}</span>
                  </div>
                  {/* Progress bar — animates from 0 to target width when inView */}
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: `${accent}15` }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: v.width } : {}}
                      transition={{ duration: 1, delay: 0.3 + i * 0.15 }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${accent}, ${accent}80)` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── Visual: Quality badge + certifications (index 3) ── */}
          {index === 3 && (
            <div className="text-center p-8">
              {/* Hexagonal badge (achieved via clip-path polygon) */}
              <div className="relative inline-flex mb-6">
                <div
                  className="w-24 h-24 border-2 flex items-center justify-center"
                  style={{
                    borderColor: `${accent}50`,
                    clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                  }}
                >
                  <Award size={36} style={{ color: accent }} />
                </div>
                {/* Outer ring — slightly larger hexagon for a layered effect */}
                <div
                  className="absolute -inset-2 border"
                  style={{
                    borderColor: `${accent}15`,
                    clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                  }}
                />
              </div>
              <div
                className="font-heading text-3xl mb-1"
                style={{ fontFamily: "var(--font-bebas), sans-serif", color: accent }}
              >
                99.8%
              </div>
              <div className="text-fg-40 text-xs tracking-[0.15em] uppercase">
                On-Time Delivery Rate
              </div>
              {/* Certification label grid */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                {CERTIFICATIONS.map((label) => (
                  <div
                    key={label}
                    className="px-2 py-1 text-[10px] text-fg-40 tracking-wider text-center rounded-lg"
                    style={{ border: "1px solid var(--steel)" }}
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Decorative corner accent lines on the visual card */}
          <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden">
            <div className="absolute top-0 right-0 w-px h-8" style={{ background: `${accent}60` }} />
            <div className="absolute top-0 right-0 h-px w-8" style={{ background: `${accent}60` }} />
          </div>
        </div>
      </motion.div>

      {/* ── Text content (slides in from opposite side) ── */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="flex-1"
      >
        {/* Feature tag (e.g. "01 — Experience") */}
        <div className="flex items-center gap-3 mb-5">
          <div className="separator" />
          <span className="text-xs tracking-[0.2em] uppercase font-medium" style={{ color: accent }}>
            {tag}
          </span>
        </div>

        {/* Icon + feature title */}
        <div className="flex items-start gap-4 mb-6">
          <div
            className="w-10 h-10 flex items-center justify-center shrink-0 mt-1 rounded-lg border"
            style={{ background: `${accent}15`, borderColor: `${accent}25` }}
          >
            <Icon size={18} style={{ color: accent }} />
          </div>
          <h3
            className="font-heading text-5xl lg:text-6xl text-fg leading-none tracking-wide"
            style={{ fontFamily: "var(--font-bebas), sans-serif" }}
          >
            {title}
          </h3>
        </div>

        {/* Feature description */}
        <p className="text-fg-50 leading-relaxed mb-8 text-sm md:text-base">{desc}</p>

        {/* Bullet points — one per translated bullet string */}
        <ul className="space-y-3">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: accent }} />
              <span className="text-fg-60 text-sm">{bullet}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}
