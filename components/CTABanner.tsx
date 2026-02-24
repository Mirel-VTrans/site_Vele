"use client";

/**
 * CTABanner
 *
 * Full-width "Contact Us" section — the primary call-to-action on the page.
 *
 * Structure:
 *   - Animated gradient mesh background (slow colour-shifting via CSS keyframes)
 *   - Geometric SVG overlay (crossed diagonal lines + concentric circles)
 *   - Radial glow effects layered over the background
 *   - Top border gradient line for visual separation from the section above
 *   - Centered header: overline → headline → description
 *   - 4-column contact card grid (email, phone, warehouse, office)
 *
 * Contact items are defined locally as an array because they include
 * mixed concerns (icons, translated labels, multiple lines, href links)
 * that don't belong in a generic data file.
 *
 * Cards animate in individually (staggered by 100 ms) when the section
 * enters the viewport.
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, Building } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function CTABanner() {
  const ref = useRef(null);

  // All animations in this section share a single inView trigger
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const { t } = useLanguage();

  /**
   * Contact card definitions.
   * `lines` — one or more display strings per card
   * `href`  — parallel array of anchor hrefs (null = plain text, no link)
   */
  const contactItems = [
    {
      icon: Mail,
      label: t("contact.email.label"),
      lines: ["info@transportevele.de", "transvele@yahoo.com"],
      accent: "#FADFD2",
      href: ["mailto:info@transportevele.de", "mailto:transvele@yahoo.com"],
    },
    {
      icon: Phone,
      label: t("contact.phone.label"),
      lines: ["+49 172 6348866"],
      accent: "#DEBEEF",
      href: ["tel:+491726348866"],
    },
    {
      icon: Building,
      label: t("contact.warehouse"),
      lines: [t("contact.warehouse.address")],
      accent: "#C6DECF",
      href: [null], // address — no link
    },
    {
      icon: MapPin,
      label: t("contact.office"),
      lines: [t("contact.office.address")],
      accent: "#59529C",
      href: [null], // address — no link
    },
  ];

  return (
    <section id="contact" ref={ref} className="relative py-28 lg:py-40 overflow-hidden gradient-mesh">

      {/*
       * Geometric SVG overlay — faint decorative lines and circles.
       * opacity-8 keeps it as a subtle texture without competing with the content.
       */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full opacity-8"
          viewBox="0 0 1440 600"
          preserveAspectRatio="xMidYMid slice"
        >
          <line x1="0"    y1="0"   x2="1440" y2="600" stroke="#FADFD2" strokeWidth="1"   strokeDasharray="4 8" />
          <line x1="1440" y1="0"   x2="0"    y2="600" stroke="#DEBEEF" strokeWidth="1"   strokeDasharray="4 8" />
          <line x1="720"  y1="0"   x2="720"  y2="600" stroke="#FADFD2" strokeWidth="0.5" strokeDasharray="4 8" />
          <line x1="0"    y1="300" x2="1440" y2="300" stroke="#DEBEEF" strokeWidth="0.5" strokeDasharray="4 8" />
          <circle cx="720" cy="300" r="200" fill="none" stroke="#FADFD2" strokeWidth="0.5" strokeDasharray="8 12" />
          <circle cx="720" cy="300" r="350" fill="none" stroke="#DEBEEF" strokeWidth="0.3" strokeDasharray="6 14" />
        </svg>
      </div>

      {/* Purple radial glow — centred, adds warmth to the dark background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(89,82,156,0.12) 0%, transparent 70%)" }}
      />

      {/* Peach radial glow — smaller, layered on top of the purple glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 40% 40% at 50% 50%, rgba(250,223,210,0.05) 0%, transparent 60%)" }}
      />

      {/* Top border — gradient line that fades from peach to lavender */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #FADFD2 30%, #DEBEEF 70%, transparent)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">

        {/* Centered section header */}
        <div className="text-center mb-16">

          {/* Overline with flanking dashes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-3 mb-8"
          >
            <div className="w-8 h-px bg-peach/40" />
            <span className="text-peach text-xs tracking-[0.3em] uppercase font-medium">
              {t("contact.overline")}
            </span>
            <div className="w-8 h-px bg-peach/40" />
          </motion.div>

          {/*
           * Large display headline — fluid responsive scale.
           *
           * Font scale (Bebas Neue, condensed ~0.45 char-width ratio):
           *   text-4xl  (36px) — mobile default:  "KONTAKTIEREN" ≈ 205px < 327px available ✓
           *   text-6xl  (60px) — sm  (640px+):     "KONTAKTIEREN" ≈ 342px < 592px available ✓
           *   text-8xl  (96px) — md  (768px+):     "KONTAKTIEREN" ≈ 547px < 720px available ✓
           *   text-9xl (128px) — lg (1024px+):     "KONTAKTIEREN" ≈ 729px < 976px available ✓
           *
           * Previous text-7xl (72px) as default caused ~410px overflow on mobile (327px available).
           */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-4xl sm:text-6xl md:text-8xl lg:text-9xl text-fg leading-none tracking-wide mb-8"
            style={{ fontFamily: "var(--font-bebas), sans-serif" }}
          >
            {t("contact.headline")}{" "}
            {/* Full gradient accent: cream → peach → lavender → purple → navy */}
            <span className="gradient-text-full">{t("contact.headline.gradient")}</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-fg-45 text-base md:text-lg mb-12 max-w-xl mx-auto leading-relaxed font-light"
          >
            {t("contact.description")}
          </motion.p>
        </div>

        {/* Contact card grid — 1 col → 2 col → 4 col */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {contactItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="relative rounded-2xl p-6 text-center group"
                style={{ background: "var(--card)", border: "1px solid var(--steel)" }}
              >
                {/*
                 * Accent bar at card top.
                 * Starts narrow and faint; expands and brightens on hover.
                 */}
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-0.5 rounded-full opacity-60 group-hover:opacity-100 group-hover:w-20 transition-all duration-300"
                  style={{ background: item.accent }}
                />

                {/* Icon container */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 border"
                  style={{ background: `${item.accent}12`, borderColor: `${item.accent}25` }}
                >
                  <Icon size={22} style={{ color: item.accent }} />
                </div>

                {/* Card label (e.g. "Email", "Phone", "Warehouse") */}
                <h4
                  className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
                  style={{ color: item.accent }}
                >
                  {item.label}
                </h4>

                {/*
                 * Contact lines — rendered as <a> if href exists, <p> otherwise.
                 * Multiple lines per card are possible (e.g. two email addresses).
                 */}
                <div className="space-y-1.5">
                  {item.lines.map((line, j) =>
                    item.href[j] ? (
                      <a
                        key={j}
                        href={item.href[j]!}
                        className="block text-fg-60 text-sm hover:text-peach transition-colors duration-200"
                      >
                        {line}
                      </a>
                    ) : (
                      <p key={j} className="text-fg-60 text-sm">
                        {line}
                      </p>
                    )
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
