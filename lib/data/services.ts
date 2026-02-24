/**
 * services.ts
 *
 * Static configuration for the Services section.
 *
 * Each entry provides only the icon and accent colour for a service card.
 * Text content (title, description, feature bullets) is intentionally
 * kept in the translation files (`lib/translations.ts`) so it can be
 * localised without touching this file.
 *
 * ServiceCard consumes these entries and looks up translated strings via
 * `t("services.<key>.title")`, `t("services.<key>.description")`, etc.
 *
 * To add a service: push a new entry here and add the matching keys to
 * both the `en` and `de` translation dictionaries.
 */

import { MapPin, Map, Truck, Zap, Thermometer, Shield } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * ServiceConfig
 *
 * Configuration shape for a single service card.
 *
 * @property key    - Short identifier used to look up translation strings
 *                    (e.g. "local" → `t("services.local.title")`).
 * @property icon   - Lucide icon component rendered inside the card icon box.
 * @property accent - Hex colour applied to the icon, accent bar, and hover glow.
 */
export interface ServiceConfig {
  key: string;
  icon: LucideIcon;
  accent: string;
}

/**
 * services
 *
 * The six service offerings shown in the Services section grid.
 * Order here determines the left-to-right, top-to-bottom render order.
 * Accent colours cycle through the brand palette to keep cards visually distinct.
 */
export const services: ServiceConfig[] = [
  { key: "local",       icon: MapPin,       accent: "#FADFD2" },
  { key: "national",    icon: Map,          accent: "#DEBEEF" },
  { key: "fleet",       icon: Truck,        accent: "#C6DECF" },
  { key: "express",     icon: Zap,          accent: "#59529C" },
  { key: "temperature", icon: Thermometer,  accent: "#FADFD2" },
  { key: "safety",      icon: Shield,       accent: "#DEBEEF" },
];
