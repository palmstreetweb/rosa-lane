# Rebranding & Migration Notes

This document provides step-by-step instructions for developer-clients to customize and rebrand this editorial portfolio template.

## 1. Customizing Copy & Content
All profile details, client records, and copy text are configured inside a single file: [lib/content.ts](file:///Users/caleb/AI/templates/rosa-lane/lib/content.ts).

To update the portfolio content:
1. Open `lib/content.ts`.
2. Modify the exported properties:
   - `profile`: Update name, role, contact email, location, and social media URLs.
   - `works`: Modify the list of categories displayed in the gallery section.
   - `featuredBlurb`: Rewrite the biography paragraph strings.
   - `latestProject`: Alter the spotlight project title and release timeline.
   - `clientList`: Edit the rows of historic client work, roles, and project years.
   - `footer`: Customize copyright notices.
   - `siteMetadata`: Replace names, canonical domains, and description tags for search optimization.

## 2. Replacing Images
By default, the template runs offline using Base64 SVG placeholders defined in [components/ImagePlaceholder.tsx](file:///Users/caleb/AI/templates/rosa-lane/components/ImagePlaceholder.tsx).

To swap these with live production images:
1. Drop image files into the `/public/` directory (e.g. `/public/portrait.jpg`).
2. Update the references in [lib/content.ts](file:///Users/caleb/AI/templates/rosa-lane/lib/content.ts) or pass the direct image paths to the components.
3. Example implementation in `components/Hero.tsx`:
   ```typescript
   // From:
   <EditorialImage type="portrait" priority alt="..." />
   
   // To:
   <EditorialImage src="/portrait.jpg" type="portrait" priority alt="..." />
   ```
The custom wrapper preserves styling transitions (grayscale filters & zoom) while rendering the custom image asset.

## 3. Editing the Color Palette
The color tokens are declared in [app/globals.css](file:///Users/caleb/AI/templates/rosa-lane/app/globals.css) as CSS custom properties under `:root`.

To change colors (e.g., to create a dark mode or swap the accent color):
1. Open [app/globals.css](file:///Users/caleb/AI/templates/rosa-lane/app/globals.css).
2. Modify the hex color values:
   ```css
   :root {
     --bg: #F2F1ED;         /* Warm off-white background */
     --bg-alt: #E8E8E6;     /* Section grey background */
     --accent: #FF3B16;     /* Primary brand accent */
     --ink: #1A1A1A;        /* Body copy black */
   }
   ```

## 4. Swapping Typography Fonts
If your client wants to use different typography:
1. Open [app/layout.tsx](file:///Users/caleb/AI/templates/rosa-lane/app/layout.tsx).
2. Change the imported fonts from `next/font/google`. For example, to swap `Fraunces` for `Playfair Display`:
   ```typescript
   import { Playfair_Display } from "next/font/google";
   
   const serif = Playfair_Display({
     variable: "--font-serif",
     subsets: ["latin"],
   });
   ```
3. Update the font bindings inside the root `<html>` className in `app/layout.tsx`.
