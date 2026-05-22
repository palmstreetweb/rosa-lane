# Rosa Lane — Editorial Portfolio Template

A high-end, fashion-editorial portfolio template built with Next.js 16.2 (App Router), Tailwind CSS v4, TypeScript, and self-hosted variable typography. Developed for Palm Street Web's design gallery to show clients a clean, premium visual direction.

## Design Aesthetic
- **Visual Structure**: Inspired by premium editorial design styles (Squarespace "Quinn" energy). Features a warm off-white canvas, vivid red-orange accents, and bold typographic hierarchies.
- **Asymmetric Grid**: Off-grid placement of images and scattered thumbnail groups to create a high-fashion, editorial layout.
- **Contrast Ratios**: Strictly adheres to WCAG AA color accessibility requirements. Vivid accent red (`--accent`) is reserved for large display headings (`>32px`). Text readability is sustained by using deep charcoal (`--ink`) for all running copy.
- **Animations**: Restrained entrance animations using a native Intersection Observer client hook. Respects user `prefers-reduced-motion` settings.

## Technology Stack
- **Framework**: Next.js 16.2 (App Router)
- **Styling**: Tailwind CSS v4 (PostCSS config)
- **Fonts**: Self-hosted Google Fonts (`Fraunces` variable serif and `Inter` sans-serif) using `next/font`
- **SEO & Socials**:
  - Full structured JSON-LD schemas (`Person` + `ProfilePage`)
  - Dynamic OpenGraph image generation (`app/og/route.tsx`)
  - Dynamic site favicon (`app/icon.tsx`) and apple-touch icon (`app/apple-icon.tsx`)
  - SEO crawling configs (`sitemap.ts` and `robots.ts`)

## Getting Started

### 1. Installation
Install project dependencies:
```bash
npm install
```

### 2. Run Locally
Launch the local development server with Turbopack:
```bash
npm run dev
```
Open `http://localhost:3000` to review the portfolio in your browser.

### 3. Production Build
Verify static rendering, dynamic routes, and TypeScript type-safety:
```bash
npm run build
```

---

## Folder Architecture

```
├── app/
│   ├── layout.tsx             # Fonts & metadata binding
│   ├── page.tsx               # Entry page structure
│   ├── globals.css            # Tailwind v4 styles & custom keyframes
│   ├── robots.ts              # SEO Crawler instructions
│   ├── sitemap.ts             # SEO Sitemap indexes
│   ├── icon.tsx               # 32x32px Favicon PNG builder
│   ├── apple-icon.tsx         # 180x180px Apple touch PNG builder
│   └── og/
│       └── route.tsx          # Dynamic Social OG card generator
├── components/
│   ├── Navigation.tsx         # Sticky navigation header
│   ├── Hero.tsx               # Layered overlapping title & main portrait
│   ├── SelectWorks.tsx        # Scattered gallery & hover-shift categories
│   ├── LatestProject.tsx      # Feature spotlight section in bg-alt grey
│   ├── ClientList.tsx         # 5-row history of select client projects
│   ├── Footer.tsx             # Oversized typography footer
│   └── ImagePlaceholder.tsx   # Inline base64 SVG components
├── hooks/
│   └── useScrollReveal.ts     # Lightweight viewport entrance trigger hook
├── lib/
│   └── content.ts             # Single source of truth for portfolio data
```

---

## Rebranding the Portfolio
You can customize the layout, text copy, client list, and styles from a single place. Read [MIGRATION_NOTES.md](file:///Users/caleb/AI/templates/rosa-lane/MIGRATION_NOTES.md) for full directions on replacing content and modifying design styles.
