"use client";

/**
 * Providers
 *
 * Root client-side context wrapper placed in the layout tree just inside <body>.
 * All context consumers (components using `useLanguage` or `useTheme`) must be
 * descendants of this component.
 *
 * Provider order matters:
 *   LanguageProvider (outer) → ThemeProvider (inner) → {children}
 *
 * LanguageProvider is outermost so ThemeProvider can potentially consume
 * language state in the future if needed.
 */

import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";

/** Props — passes through any React child tree */
interface ProvidersProps {
  children: React.ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  return (
    <LanguageProvider>
      <ThemeProvider>{children}</ThemeProvider>
    </LanguageProvider>
  );
}
