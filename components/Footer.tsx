"use client";

/**
 * Footer
 *
 * Site-wide footer with four columns and a bottom legal bar.
 *
 * Columns:
 *   1. Brand — logo, tagline description, full contact details
 *   2. Services — quick links to the #services section
 *   3. Company — quick links (About, Partners, Careers, Imprint)
 *   4. Contact  — compact plain-text contact information
 *
 * Navigation: clicking any footer link calls `go()`, which smooth-scrolls
 * to the target section. Links pointing to "#" (Careers, Imprint) are
 * no-ops until those pages are built.
 *
 * Text content is fully localised via LanguageContext.
 */

import { MapPin, Mail, Phone } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  // Service links — all scroll to #services (could deep-link to individual cards later)
  const serviceLinks = [
    { label: t("footer.services.local"),       href: "#services" },
    { label: t("footer.services.national"),    href: "#services" },
    { label: t("footer.services.express"),     href: "#services" },
    { label: t("footer.services.temperature"), href: "#services" },
    { label: t("footer.services.fleet"),       href: "#services" },
  ];

  // Company links — mix of section anchors and placeholder hrefs
  const companyLinks = [
    { label: t("footer.company.about"),    href: "#about" },
    { label: t("footer.company.partners"), href: "#partners" },
    { label: t("footer.company.careers"),  href: "#" },
    { label: t("footer.company.imprint"),  href: "#" },
  ];

  /**
   * Smooth-scrolls to the target section.
   * Links with href="#" are intentionally no-ops (not yet implemented).
   * @param href - CSS selector of the target element
   */
  const go = (href: string) => {
    if (href === "#") return;
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{ background: "var(--surface)", borderTop: "1px solid var(--steel)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-12">

        {/* Main grid — 1 col on mobile, 2 col on md, 5 col on lg */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">

          {/* ── Column 1: Brand + full contact details ── */}
          <div className="lg:col-span-2">

            {/* Logo — same hierarchy as Navbar: TRANSPORTE smaller, VELE larger */}
            <div className="flex flex-col mb-6">
              {/* "TRANSPORTE" — secondary descriptor, smaller, muted */}
              <span
                className="font-heading text-sm tracking-[0.18em] text-fg-35"
                style={{ fontFamily: "var(--font-bebas), sans-serif" }}
              >
                TRANSPORTE
              </span>
              {/* "VELE" — primary wordmark, gradient accent */}
              <span
                className="font-heading text-3xl tracking-wider gradient-text -mt-0.5"
                style={{ fontFamily: "var(--font-bebas), sans-serif" }}
              >
                VELE
              </span>
            </div>

            {/* Short company tagline */}
            <p className="text-fg-35 text-sm leading-relaxed mb-8 max-w-xs">
              {t("footer.description")}
            </p>

            {/* Contact links — email and phone are clickable anchors */}
            <div className="space-y-3 mb-8">
              <a
                href="mailto:info@transportevele.de"
                className="flex items-center gap-3 text-fg-35 hover:text-peach transition-colors text-sm group"
              >
                <Mail size={14} className="text-peach/50 group-hover:text-peach transition-colors shrink-0" />
                info@transportevele.de
              </a>
              <a
                href="mailto:transvele@yahoo.com"
                className="flex items-center gap-3 text-fg-35 hover:text-peach transition-colors text-sm group"
              >
                <Mail size={14} className="text-peach/50 group-hover:text-peach transition-colors shrink-0" />
                transvele@yahoo.com
              </a>
              <a
                href="tel:+491726348866"
                className="flex items-center gap-3 text-fg-35 hover:text-peach transition-colors text-sm group"
              >
                <Phone size={14} className="text-peach/50 group-hover:text-peach transition-colors shrink-0" />
                +49 172 6348866
              </a>
              {/* Warehouse address — not clickable */}
              <div className="flex items-start gap-3 text-fg-35 text-sm">
                <MapPin size={14} className="text-peach/50 shrink-0 mt-0.5" />
                <div>
                  <p>Saarstrasse 7, 78554 Aldingen</p>
                  <p className="text-fg-25 text-xs mt-0.5">(Warehouse)</p>
                </div>
              </div>
              {/* Office address — not clickable */}
              <div className="flex items-start gap-3 text-fg-35 text-sm">
                <MapPin size={14} className="text-peach/50 shrink-0 mt-0.5" />
                <div>
                  <p>Bismarckstraße 64, 78647 Trossingen</p>
                  <p className="text-fg-25 text-xs mt-0.5">(Office)</p>
                </div>
              </div>
            </div>
          </div>

          {/* ── Column 2: Services links ── */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-fg-60 mb-5">
              {t("footer.services.title")}
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => go(link.href)}
                    className="text-fg-30 hover:text-peach text-sm transition-colors duration-200 relative group text-left"
                  >
                    {/* Hover indicator — small horizontal dash appears to the left */}
                    <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-px bg-peach opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 3: Company links ── */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-fg-60 mb-5">
              {t("footer.company.title")}
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => go(link.href)}
                    className="text-fg-30 hover:text-peach text-sm transition-colors duration-200 relative group text-left"
                  >
                    <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-px bg-peach opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 4: Compact plain-text contact info ── */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-fg-60 mb-5">
              {t("footer.contact.title")}
            </h4>
            <ul className="space-y-3">
              <li className="text-fg-30 text-sm">info@transportevele.de</li>
              <li className="text-fg-30 text-sm">+49 172 6348866</li>
              <li className="text-fg-30 text-sm">78554 Aldingen</li>
              <li className="text-fg-30 text-sm">78647 Trossingen</li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── Bottom legal bar ── */}
      <div style={{ borderTop: "1px solid var(--steel)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-fg-20 text-xs">{t("footer.copyright")}</p>

          {/* Legal links — Privacy, Terms, Imprint (no destinations yet) */}
          <div className="flex items-center gap-6">
            {[t("footer.privacy"), t("footer.terms"), t("footer.imprint")].map((item) => (
              <button
                key={item}
                className="text-fg-20 hover:text-fg-45 text-xs transition-colors duration-200"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
