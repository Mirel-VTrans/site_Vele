"use client";

/**
 * Partners
 *
 * Page section that displays the company's logistics partner network
 * in a 4-column card grid.
 *
 * Structure:
 *   - SectionHeader  → overline + headline (with text-stroke accent) + description
 *   - PartnerCard × N → responsive grid (1 col → 2 col → 4 col)
 *
 * Partner data (name, location, phone, services, accent colour) is defined
 * in `lib/data/partners.ts`. Adding a new partner requires only adding
 * an entry there — no changes needed in this component.
 *
 * Uses `--background` as its background colour, alternating with the
 * Stats section (`--surface`) above it.
 */

import { useRef } from "react";
import { useInView } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeader from "@/components/ui/SectionHeader";
import PartnerCard from "@/components/PartnerCard";
import { partners } from "@/lib/data/partners";

export default function Partners() {
  const headerRef = useRef(null);

  // Animate the section header once when it enters the viewport
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  const { t } = useLanguage();

  return (
    <section
      id="partners"
      className="section-padding"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div ref={headerRef}>
          <SectionHeader
            overline={t("partners.overline")}
            headline={
              <>
                {t("partners.headline")}{" "}
                {/* Stroke word: transparent fill with a coloured outline */}
                <span className="text-stroke">{t("partners.headline.stroke")}</span>
              </>
            }
            description={t("partners.description")}
            inView={headerInView}
            className="mb-16"
            descriptionClassName="max-w-lg"
          />
        </div>

        {/*
         * Partner grid.
         * Each PartnerCard manages its own useInView and staggered entrance.
         * Using `partner.name` as key assumes partner names are unique — true
         * for the current dataset in lib/data/partners.ts.
         */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {partners.map((partner, i) => (
            <PartnerCard key={partner.name} partner={partner} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
