"use client";

/**
 * Services
 *
 * Page section displaying the company's six service offerings in a 3-column grid.
 *
 * Structure:
 *   - SectionHeader  → overline + headline (with text-stroke accent) + description
 *   - ServiceCard × 6 → responsive grid (1 col → 2 col → 3 col)
 *
 * The service configurations (icon, accent colour, i18n key) are defined in
 * `lib/data/services.ts` so adding or reordering services requires only
 * editing that file — no changes needed here.
 *
 * Uses `--background` as the section background to alternate with the
 * adjacent About (`--surface`) and Stats (`--surface`) sections.
 */

import { useRef } from "react";
import { useInView } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeader from "@/components/ui/SectionHeader";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/lib/data/services";

export default function Services() {
  const headerRef = useRef(null);

  // Animate the section header when it enters the viewport
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  const { t } = useLanguage();

  return (
    <section id="services" className="section-padding" style={{ background: "var(--background)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div ref={headerRef}>
          <SectionHeader
            overline={t("services.overline")}
            headline={
              <>
                {t("services.headline")}{" "}
                {/* Stroke word: transparent fill with a coloured outline */}
                <span className="text-stroke">{t("services.headline.stroke")}</span>
              </>
            }
            description={t("services.description")}
            inView={headerInView}
            className="mb-16"
            descriptionClassName="max-w-lg"
          />
        </div>

        {/*
         * Responsive service grid.
         * Each ServiceCard animates in independently via its own useInView hook.
         * Cards are staggered by their index (delay = index × 100 ms).
         */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.key} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
