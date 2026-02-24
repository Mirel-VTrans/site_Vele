"use client";

/**
 * Navbar
 *
 * Fixed top navigation bar with frosted glass effect, language toggle,
 * theme toggle, and a mobile hamburger menu.
 *
 * Behaviour:
 *   - Transparent at the top of the page; `.glass` class applied once the
 *     user scrolls more than 40 px (tracked via a passive scroll listener).
 *   - Smooth-scroll to sections via `go()` helper using scrollIntoView.
 *   - Language switch (EN / DE) persisted via LanguageContext → localStorage.
 *   - Theme switch (dark / light) persisted via ThemeContext → localStorage.
 *   - Mobile menu uses Framer Motion AnimatePresence for height animation.
 *
 * Accessibility:
 *   - Language toggle uses role="radiogroup" + role="radio" + aria-checked.
 *   - Theme button has aria-label describing the target state.
 *   - Hamburger button has aria-label="Toggle menu".
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";

export default function Navbar() {
  // true once the user scrolls past 40 px — triggers the glass background
  const [scrolled, setScrolled] = useState(false);

  // true when the mobile hamburger menu is open
  const [menuOpen, setMenuOpen] = useState(false);

  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  // Refs used to measure rendered widths of language toggle options
  // (kept for future dynamic pill sizing if options change length)
  const langRef1 = useRef<HTMLSpanElement>(null);
  const langRef2 = useRef<HTMLSpanElement>(null);

  // Build nav links from i18n so labels update on language switch
  const navLinks = [
    { label: t("nav.about"),    href: "#about" },
    { label: t("nav.services"), href: "#services" },
    { label: t("nav.partners"), href: "#partners" },
    { label: t("nav.contact"),  href: "#contact" },
  ];

  // Attach passive scroll listener on mount; remove on unmount
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /**
   * Closes the mobile menu and scrolls smoothly to the target section.
   * @param href - CSS selector of the target element (e.g. "#about")
   */
  const go = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  /**
   * Returns inline style for the sliding pill inside the language toggle.
   * The pill slides left (EN) or right (DE) based on current language.
   * Fixed pixel values match the toggle-option padding in globals.css.
   */
  const getLangPillStyle = () => {
    if (language === "en") return { left: "3px", width: "36px" };
    return { left: "39px", width: "36px" };
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass" : "bg-transparent"}`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20">

        {/* Logo — clicking scrolls back to the top of the page */}
        <a
          href="#"
          className="flex flex-col leading-none group"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          {/* "TRANSPORTE" — secondary descriptor, smaller, muted */}
          <span
            className="font-heading text-xs lg:text-sm tracking-[0.18em] text-fg-40 group-hover:text-fg-60 transition-colors duration-300"
            style={{ fontFamily: "var(--font-bebas), sans-serif" }}
          >
            TRANSPORTE
          </span>
          {/* "VELE" — primary wordmark, larger, gradient accent */}
          <span
            className="font-heading text-2xl lg:text-3xl tracking-wider gradient-text -mt-0.5"
            style={{ fontFamily: "var(--font-bebas), sans-serif" }}
          >
            VELE
          </span>
        </a>

        {/* Desktop navigation links — hidden on mobile */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => go(link.href)}
                className="text-sm font-medium tracking-wider text-fg-50 hover:text-peach transition-colors duration-200 uppercase relative group"
              >
                {link.label}
                {/* Underline that grows from 0 to full width on hover */}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-peach to-lavsoft group-hover:w-full transition-all duration-300" />
              </button>
            </li>
          ))}
        </ul>

        {/* Right controls: language toggle + theme toggle + hamburger */}
        <div className="flex items-center gap-3">

          {/* Language toggle (desktop) — sliding pill between EN and DE */}
          <div className="hidden lg:flex toggle-switch" role="radiogroup" aria-label="Language">
            {/* Sliding pill — positioned by getLangPillStyle() */}
            <div className="toggle-pill" style={getLangPillStyle()} />
            <span
              ref={langRef1}
              className={`toggle-option ${language === "en" ? "active" : ""}`}
              onClick={() => setLanguage("en" as Language)}
              role="radio"
              aria-checked={language === "en"}
            >
              EN
            </span>
            <span
              ref={langRef2}
              className={`toggle-option ${language === "de" ? "active" : ""}`}
              onClick={() => setLanguage("de" as Language)}
              role="radio"
              aria-checked={language === "de"}
            >
              DE
            </span>
          </div>

          {/* Theme toggle button (desktop) — shows Sun in dark mode, Moon in light mode */}
          <button
            onClick={toggleTheme}
            className="hidden lg:flex items-center justify-center w-9 h-9 rounded-lg border transition-all duration-300 hover:scale-105"
            style={{
              borderColor: "var(--steel)",
              background: theme === "dark" ? "rgba(13,61,85,0.5)" : "rgba(89,82,156,0.08)",
            }}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? (
              <Sun size={16} className="text-peach" />
            ) : (
              <Moon size={16} className="text-purple" />
            )}
          </button>

          {/* Hamburger button — visible only on mobile */}
          <button
            className="lg:hidden p-2 text-fg hover:text-peach transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/*
       * Mobile menu — slides open/closed via Framer Motion height animation.
       * AnimatePresence handles unmounting after the exit animation completes.
       */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden glass overflow-hidden"
            style={{ borderTop: "1px solid var(--steel)" }}
          >
            <div className="px-6 py-6 flex flex-col gap-4">

              {/* Mobile nav links — staggered entrance animation */}
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => go(link.href)}
                  className="text-left text-fg-80 hover:text-peach font-medium tracking-wider uppercase text-sm py-2 transition-colors duration-200"
                  style={{ borderBottom: "1px solid var(--steel)" }}
                >
                  {link.label}
                </motion.button>
              ))}

              {/* Mobile controls row — language + theme toggles */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="flex items-center gap-3 pt-2"
              >
                {/* Mobile language toggle */}
                <div className="toggle-switch" role="radiogroup" aria-label="Language">
                  <div className="toggle-pill" style={getLangPillStyle()} />
                  <span
                    className={`toggle-option ${language === "en" ? "active" : ""}`}
                    onClick={() => setLanguage("en" as Language)}
                  >
                    EN
                  </span>
                  <span
                    className={`toggle-option ${language === "de" ? "active" : ""}`}
                    onClick={() => setLanguage("de" as Language)}
                  >
                    DE
                  </span>
                </div>

                {/* Mobile theme toggle */}
                <button
                  onClick={toggleTheme}
                  className="flex items-center justify-center w-9 h-9 rounded-lg border transition-all duration-300"
                  style={{
                    borderColor: "var(--steel)",
                    background: theme === "dark" ? "rgba(13,61,85,0.5)" : "rgba(89,82,156,0.08)",
                  }}
                  aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                >
                  {theme === "dark" ? (
                    <Sun size={16} className="text-peach" />
                  ) : (
                    <Moon size={16} className="text-purple" />
                  )}
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
