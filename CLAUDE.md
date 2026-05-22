# CLAUDE.md

## Build and Dev Commands
- **Development Server**: `npm run dev`
- **Production Build**: `npm run build`
- **Lint Codebase**: `npm run lint`

## Technical & Style Guidelines
- **Single Source of Truth**: All page copy, metadata definitions, client records, and socials are defined in [lib/content.ts](file:///Users/caleb/AI/templates/rosa-lane/lib/content.ts). Do not hardcode content in JSX elements.
- **Styling**: Tailwind v4 via PostCSS. Core design system custom variables and typography scales are declared in [app/globals.css](file:///Users/caleb/AI/templates/rosa-lane/app/globals.css).
- **Typography**: 
  - Serif (Display): `Fraunces` variable font. Applied using `--font-serif` (and `--font-fraunces-italic`).
  - Sans (Body / Big Headings): `Inter`. Applied using `--font-sans`.
- **Accessibility (a11y)**:
  - Vivid orange-red (`--accent`) is only permitted for large display copy. Small text and long copy must use `--ink` to satisfy WCAG AA contrast rules.
  - Interactive anchors must implement visible focus ring rings and support smooth keyboard navigation.
  - Animations respect `prefers-reduced-motion` media queries.
- **SEO**:
  - Embedded Person & ProfilePage JSON-LD schemas in `app/page.tsx`.
  - Next sitemap at `app/sitemap.ts` and robots at `app/robots.ts`.
  - Dynamic OG Image at `app/og/route.tsx`, Favicon at `app/icon.tsx`, and Apple Touch Icon at `app/apple-icon.tsx`.
- **Images**:
  - Use [components/ImagePlaceholder.tsx](file:///Users/caleb/AI/templates/rosa-lane/components/ImagePlaceholder.tsx) (`EditorialImage` component) for all imagery, which wraps standard next/image and generates offline base64 SVGs to ensure layout renders correctly without broken link placeholders.
- **State & Rendering**: Keep page sections as Next.js Server Components. Client-side animations (e.g. scroll reveal observers) must be isolated in clean provider hooks.
