"use client";

/**
 * ThemeContext
 *
 * Provides app-wide theme state ("dark" | "light") and controls for
 * switching or toggling it. The active theme is applied by setting the
 * `data-theme` attribute on `<html>`, which drives CSS custom-property
 * overrides defined in globals.css. The preference is persisted to
 * localStorage under the key `"tv-theme"` and restored on first mount.
 *
 * Exports:
 *   - `Theme`          — union type "dark" | "light"
 *   - `ThemeProvider`  — wraps the component tree; must be an ancestor
 *                        of any component calling `useTheme()`
 *   - `useTheme()`     — consumer hook; throws if used outside provider
 */

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";

/** Supported colour themes. */
export type Theme = "dark" | "light";

/**
 * Shape of the value provided by ThemeContext.
 *
 * @property theme       - The currently active theme.
 * @property setTheme    - Switches to a specific theme.
 * @property toggleTheme - Flips between dark and light.
 */
interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

/** Internal context — undefined until ThemeProvider mounts. */
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * ThemeProvider
 *
 * Initialises theme state from localStorage on mount (defaults to "dark").
 * Immediately sets `data-theme` on `<html>` so the page never flashes
 * the wrong theme during hydration.
 *
 * @param children - The component subtree that should have access to
 *                   theme state and the toggle helpers.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");

  // Restore persisted theme on first mount and apply the data-theme attribute.
  // Falls back to "dark" if nothing is stored or the stored value is invalid.
  useEffect(() => {
    const stored = localStorage.getItem("tv-theme") as Theme | null;
    if (stored && (stored === "dark" || stored === "light")) {
      setThemeState(stored);
      document.documentElement.setAttribute("data-theme", stored);
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  /**
   * setTheme
   *
   * Switches to an explicit theme, persists the choice to localStorage,
   * and updates `data-theme` on `<html>` so CSS variables react immediately.
   *
   * @param t - The theme to activate ("dark" or "light").
   */
  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    localStorage.setItem("tv-theme", t);
    document.documentElement.setAttribute("data-theme", t);
  }, []);

  /**
   * toggleTheme
   *
   * Flips the current theme: dark → light or light → dark.
   * Uses the functional `setState` form to guarantee the transition is
   * based on the latest state value rather than a stale closure.
   */
  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      localStorage.setItem("tv-theme", next);
      document.documentElement.setAttribute("data-theme", next);
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * useTheme
 *
 * Convenience hook for consuming ThemeContext. Must be called inside
 * a component that is a descendant of ThemeProvider.
 *
 * @throws Error if called outside of a ThemeProvider.
 * @returns `{ theme, setTheme, toggleTheme }` from the nearest provider.
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
