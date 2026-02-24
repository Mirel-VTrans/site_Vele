/**
 * partners.ts
 *
 * Static data for the Partners section.
 *
 * Each entry describes a logistics company that Transporte Vele
 * collaborates with. The `accent` colour is used by PartnerCard to
 * colour-code icons, borders, and hover glows so each card has a
 * distinct visual identity while staying within the brand palette.
 *
 * To add a partner: push a new object into the `partners` array.
 * PartnerCard will render it automatically — no other files need changing.
 */

/**
 * Partner
 *
 * Data shape for a single logistics partner entry.
 *
 * @property name     - Company display name shown in the card header.
 * @property location - City / region string (e.g. "Ulm, Baden-Württemberg").
 * @property phone    - International-format phone number string.
 * @property services - Comma-separated list of service categories offered.
 * @property accent   - Hex colour used for card icon, border, and glow.
 */
export interface Partner {
  name: string;
  location: string;
  phone: string;
  services: string;
  accent: string;
}

/**
 * partners
 *
 * The eight logistics companies currently listed as Transporte Vele's
 * partners. Colours cycle through the brand palette (peach → lavender →
 * sage → purple) to keep adjacent cards visually distinct.
 */
export const partners: Partner[] = [
  {
    name: "DHL",
    location: "Albertistraße 7, 78056 Villingen-Schwenningen",
    phone: "+49 7720 9959825",
    services: "Express & Parcel, Freight",
    accent: "#FADFD2",
  },
  {
    name: "NOERPEL",
    location: "Drachenloch 2, 78052 Villingen-Schwenningen",
    phone: "+49 7721 94493213",
    services: "Freight, Warehousing, Logistics",
    accent: "#DEBEEF",
  },
  {
    name: "Gebrüder Weiss",
    location: "Aldingen, Baden-Württemberg",
    phone: "+49 7424 9400-0",
    services: "Land Transport, Logistics",
    accent: "#C6DECF",
  },
  {
    name: "Trans-o-Flex",
    location: "Heinrich-Hertz-Straße 2, 78166 Donaueschingen",
    phone: "+49 173 6576434",
    services: "Express, Temperature-Controlled",
    accent: "#59529C",
  },
  {
    name: "FedEx",
    location: " Baarstraße 6, 78652 Deißlingen",
    phone: "+49 7420 7794616",
    services: "Express, International Freight",
    accent: "#FADFD2",
  },
  {
    name: "Renn",
    location: "Tuttlingen, Baden-Württemberg",
    phone: "+49 7461 9260-0",
    services: "Regional Transport, Freight",
    accent: "#DEBEEF",
  },
  {
    name: "Karl Dischinger",
    location: "Ehrenkirchen, Baden-Württemberg",
    phone: "+49 7633 9501-0",
    services: "Logistics, Warehousing, Transport",
    accent: "#C6DECF",
  },
  {
    name: "Swiss Post Cargo",
    location: "In Rohräcker 5, 78554 Aldingen",
    phone: "+41 848 888 888",
    services: "Cargo, International Transport",
    accent: "#59529C",
  },
];
