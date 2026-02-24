"use client";

/**
 * About
 *
 * Page section that introduces the company with four alternating feature rows.
 * Each row shows a visual data card (timeline, team, fleet, certifications)
 * paired with translated text (tag, title, description, bullet points).
 *
 * Structure:
 *   - SectionHeader   → overline + headline + description
 *   - FeatureRow × 4  → alternating visual/text layout (index 0–3)
 *
 * The section uses `--surface` as its background to visually separate it
 * from the adjacent Hero and Services sections.
 */

import { useRef } from "react";
import { useInView } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureRow from "@/components/FeatureRow";

/** Total number of feature rows to render */
const FEATURE_COUNT = 4;

export default function About() {
  const headerRef = useRef(null);

  // Trigger the SectionHeader entrance animation when it reaches the viewport
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  const { t } = useLanguage();

  return (
    <section id="about" className="section-padding" style={{ background: "var(--surface)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section header — ref attached so useInView can track it */}
        <div ref={headerRef}>
          <SectionHeader
            overline={t("about.overline")}
            headline={
              <>
                {t("about.headline")}{" "}
                {/* Accent word rendered with full gradient (peach → lavender → mint → purple) */}
                <span className="gradient-text-full">{t("about.headline.accent")}</span>
              </>
            }
            description={t("about.description")}
            inView={headerInView}
            className="mb-20 lg:mb-28"
            descriptionClassName="max-w-2xl"
          />
        </div>

        {/*
         * Render FEATURE_COUNT rows.
         * Each FeatureRow is self-contained — it owns its own inView ref
         * and animates independently as the user scrolls down.
         */}
        {Array.from({ length: FEATURE_COUNT }, (_, i) => (
          <FeatureRow key={i} index={i} />
        ))}
      </div>
    </section>
  );
}
