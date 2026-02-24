# Nexus Freight — Project Memory

## Stack
- Next.js 15 App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide React
- Google Fonts: Bebas Neue (`--font-bebas`), DM Sans (`--font-dm-sans`)
- Theme system: `data-theme="light"/"dark"` on `<html>`, CSS custom properties

## Architecture
- `app/page.tsx` — page assembly (imports sections)
- `app/globals.css` — CSS variables + all custom classes
- `app/layout.tsx` — fonts, metadata, Providers wrapper
- `components/Providers.tsx` — LanguageProvider + ThemeProvider
- `contexts/LanguageContext.tsx`, `ThemeContext.tsx`
- `lib/translations.ts` — all i18n strings (EN/DE)

## Component Structure (after refactor)
```
components/
  ui/
    SectionHeader.tsx   ← overline + h2 + description (align="left"|"center")
    AnimatedCounter.tsx ← animated number counter
  FeatureRow.tsx        ← About section rows (self-contained with inView)
  ServiceCard.tsx       ← Services grid card (uses ServiceConfig from lib)
  PartnerCard.tsx       ← Partners grid card (uses Partner from lib)
  Navbar.tsx, Hero.tsx, About.tsx, Services.tsx
  Stats.tsx, Partners.tsx, CTABanner.tsx, Footer.tsx
lib/
  data/
    partners.ts   ← Partner[] array + Partner interface
    services.ts   ← ServiceConfig[] array + ServiceConfig interface
  translations.ts
```

## Theme CSS Variables
Dark (default): navy background, cream foreground, dark cards
Light: `--background: #E5E0D5`, `--surface: #F2EDE4`, `--card: #FDFAF5`,
       `--steel: #BDB8AE`, `--foreground: #0D1B2A`, `--muted: #4E5E6E`

## Key Classes
- `.service-card`, `.partner-card` — card styles with hover + light-mode shadows
- `.glass` — frosted navbar
- `.gradient-text`, `.gradient-text-full`, `.text-stroke` — text effects
- `.section-padding` — py-100px (60px mobile)
- `.separator` — 60px gradient bar before overlines
- `.btn-primary`, `.btn-secondary`, `.btn-nav` — 3D button system

## User Preferences
- Romanian communication preferred
- Requests clean-code, component extraction, scalable structure
