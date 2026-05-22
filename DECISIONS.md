# Architectural & Design Decisions

This document outlines key technical and visual layout decisions implemented in the Rosa Lane portfolio template.

## 1. Tailwind CSS v4 Configuration
- **Decision**: Define colors and fonts directly inside [app/globals.css](file:///Users/caleb/AI/templates/rosa-lane/app/globals.css) using CSS variable mapping within the `@theme` directive, bypassing the legacy `tailwind.config.js` file.
- **Rationale**: Next.js 16 and Tailwind v4 embrace a CSS-first design flow. Storing values as custom properties makes them instantly accessible in global rules, next/font bindings, and local CSS classes.

## 2. Typography Strategy (Fraunces & Inter)
- **Decision**: Set up `Fraunces` (Roman and Italic variants) as the main editorial serif, alongside `Inter` as the primary structural sans-serif.
- **Rationale**:
  - `Fraunces` offers high-contrast optical sizing options, rendering beautifully for huge hero fonts and italic labels.
  - `Inter` provides neutral, high-legibility layout support. By styling category headings as `Inter 900` (black weight, capitalized, negative tracking), we construct a stark editorial contrast.

## 3. Accessibility & WCAG AA Contrast Compliance
- **Decision**: Avoid using `--accent` (`#FF3B16` orange-red) for standard paragraph copy. Accent text is restricted to titles exceeding `32px` in sizing. All small body texts, years, and label items use `--ink` (`#1A1A1A`) over the warm off-white background (`#F2F1ED`).
- **Rationale**: Vivid red on warm off-white has a contrast ratio of ~3.8:1, which fails the WCAG AA requirement of 4.5:1 for normal-sized text. Standardizing ink for body copy guarantees compliance while preserving the vivid accent for display titles.

## 4. Offline Base64 SVG Placeholders
- **Decision**: Implement a dynamic, local Base64 SVG placeholder utility in [components/ImagePlaceholder.tsx](file:///Users/caleb/AI/templates/rosa-lane/components/ImagePlaceholder.tsx) rather than shipping static assets or requesting remote images.
- **Rationale**:
  - The template works instantly out-of-the-box in offline mode.
  - Generates zero network requests during development and client demo runs.
  - Designed as drop-in replacement links inside [lib/content.ts](file:///Users/caleb/AI/templates/rosa-lane/lib/content.ts). Developers can exchange these data URIs for real image URLs without touching component JSX layouts.

## 5. Non-Blocking Scroll Entrance Animations
- **Decision**: Build a custom [hooks/useScrollReveal.ts](file:///Users/caleb/AI/templates/rosa-lane/hooks/useScrollReveal.ts) hook that leverages a single browser `IntersectionObserver` instance instead of importing heavy motion libraries.
- **Rationale**:
  - Maintains a tiny bundle size (zero dependencies).
  - Respects standard accessibility settings (`prefers-reduced-motion: reduce`) by disabling transforms and transitions in CSS.
  - Isolate the observer logic into a client-only wrapper, keeping all structural markup as SEO-friendly Server Components.
