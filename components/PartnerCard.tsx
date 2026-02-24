"use client";

/**
 * PartnerCard
 *
 * Renders a single partner company card in the Partners grid.
 *
 * Layout (top → bottom):
 *   - Top accent gradient line (becomes fully opaque on hover)
 *   - Company icon + name row
 *   - Contact details: location, phone, services (with Lucide icons)
 *
 * Decorative effects:
 *   - Radial glow appears on hover, using the partner's accent colour
 *   - Card slides up and fades in when it enters the viewport
 *
 * Each card is independent — it owns its own IntersectionObserver ref
 * so individual cards animate as they scroll into view.
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Building2, MapPin, Phone, Briefcase } from "lucide-react";
import type { Partner } from "@/lib/data/partners";

/** Props received from the Partners grid */
interface PartnerCardProps {
  /** Partner data object — name, location, phone, services, accent colour */
  partner: Partner;
  /** Zero-based card index — used to stagger the entrance animation */
  index: number;
}

export default function PartnerCard({ partner, index }: PartnerCardProps) {
  const ref = useRef(null);

  // Card animates in once it reaches -60px from the viewport bottom edge
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="partner-card relative overflow-hidden group p-6"
    >
      {/*
       * Top accent gradient line.
       * Partially transparent at rest, fully visible on hover.
       * Fades from accent colour to transparent (left → right).
       */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 opacity-60 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, ${partner.accent}, transparent)` }}
      />

      {/* Radial glow — emerges from the top centre on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at 50% 0%, ${partner.accent}08 0%, transparent 60%)` }}
      />

      <div className="relative">

        {/* Company icon + name */}
        <div className="flex items-center gap-3 mb-5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center border shrink-0"
            style={{ background: `${partner.accent}12`, borderColor: `${partner.accent}25` }}
          >
            <Building2 size={18} style={{ color: partner.accent }} />
          </div>
          <h3
            className="font-heading text-2xl text-fg tracking-wider leading-none"
            style={{ fontFamily: "var(--font-bebas), sans-serif" }}
          >
            {partner.name}
          </h3>
        </div>

        {/* Contact details — icon + text rows */}
        <div className="space-y-3">
          <div className="flex items-start gap-2.5">
            <MapPin size={14} className="shrink-0 mt-0.5" style={{ color: `${partner.accent}80` }} />
            <span className="text-fg-50 text-sm">{partner.location}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <Phone size={14} className="shrink-0 mt-0.5" style={{ color: `${partner.accent}80` }} />
            <span className="text-fg-50 text-sm">{partner.phone}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <Briefcase size={14} className="shrink-0 mt-0.5" style={{ color: `${partner.accent}80` }} />
            <span className="text-fg-45 text-xs">{partner.services}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
