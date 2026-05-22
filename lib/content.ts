export interface Profile {
  name: string;
  role: string;
  email: string;
  location: string;
  instagram: string;
  linkedin: string;
  heroWord: string;
  bio: string[];
}

export interface LatestProject {
  label: string;
  title: string;
  note: string;
}

export interface ClientEntry {
  role: string;
  year: string;
  project: string;
}

export interface FooterConfig {
  name: string;
  email: string;
  smallPrint: string;
}

export const profile: Profile = {
  name: "ROSA LANE",
  role: "Stylist & Creative Director",
  email: "hello@rosalane.design",
  location: "Los Angeles & Milan",
  instagram: "https://instagram.com/rosalane",
  linkedin: "https://linkedin.com/in/rosalane",
  heroWord: "PORTFOLIO",
  bio: [
    "I'm Rosa — a stylist and creative director moving between Los Angeles and Milan. I came up through editorial and never quite left the page.",
    "Fifteen years in fashion and counting: I've styled, art-directed, consulted, and occasionally made trouble. I build images meant to outlive the season."
  ]
};

export const works: string[] = [
  "ISSUE 204",
  "EDITORIAL STYLING",
  "CREATIVE DIRECTION",
  "STREET PHOTOGRAPHY"
];

export const featuredBlurb: string[] = [
  "When I'm not styling or directing, I consult for luxury houses across the globe. The travel fed my first book — a coffee-table study of the most dressed people waiting on public transit.",
  "Commercial folio available on request."
];

export const latestProject: LatestProject = {
  label: "Latest Project",
  title: "Transit — street photography",
  note: "Launching early next year"
};

export const clientList: ClientEntry[] = [
  { role: "Creative Direction", year: "2024", project: "Maison Field" },
  { role: "Stylist", year: "2023", project: "Atlas Quarterly" },
  { role: "Editorial Lead", year: "2022", project: "Form Magazine" },
  { role: "Stylist", year: "2021", project: "Noon Editions" },
  { role: "Associate Stylist", year: "2020", project: "Lane Issue No.1" }
];

export const footer: FooterConfig = {
  name: "ROSA LANE",
  email: "hello@rosalane.design",
  smallPrint: "Design template — Palm Street Web"
};

export const siteMetadata = {
  title: "Rosa Lane — Stylist & Creative Director",
  description: "Editorial styling and creative direction portfolio of Rosa Lane, moving between Los Angeles & Milan. Fifteen years building images meant to outlive the season.",
  url: "https://rosalane.design",
  ogImage: "https://rosalane.design/og.jpg",
  twitterHandle: "@rosalanestudio",
  metadataBase: "https://rosalane.design",
};

export interface EditorialImageConfig {
  src: string;
  alt: string;
}

// ==========================================
// REAL EDITORIAL STOCK PHOTOGRAPHY IMAGES
// Cohesive photoshoot: model in warm beige suit
// Photographer: Ksenia Chernaya (Pexels)
// License: Free for commercial use (Pexels License)
// ==========================================

// Photo 01: Hero Portrait (4:5 Aspect Ratio)
// Source ID: https://www.pexels.com/photo/3965548/
export const heroImage: EditorialImageConfig = {
  src: "/images/model/img-01.jpg",
  alt: "Rosa Lane portfolio portrait — creative director wearing a beige linen suit against a minimalist wall",
};

// Photo 02: Selected Works Figure 1 (2:3 Aspect Ratio)
// Source ID: https://www.pexels.com/photo/3965545/
export const workImage1: EditorialImageConfig = {
  src: "/images/model/img-02.jpg",
  alt: "Editorial fashion styling Fig. 1 — model in a beige suit standing with hands in pockets",
};

// Photo 03: Selected Works Figure 2 (1:1 Aspect Ratio)
// Source ID: https://www.pexels.com/photo/3965551/
export const workImage2: EditorialImageConfig = {
  src: "/images/model/img-03.jpg",
  alt: "Editorial fashion staging Fig. 2 — model in neutral wardrobe sitting on a minimalist stool",
};

// Photo 04: Selected Works Figure 3 (4:5 Aspect Ratio)
// Source ID: https://www.pexels.com/photo/3965552/
export const workImage3: EditorialImageConfig = {
  src: "/images/model/img-04.jpg",
  alt: "Editorial profile shot Fig. 3 — model in structured beige tailoring, looking away",
};

// Photo 05: Selected Works Featured Block (16:9 Aspect Ratio)
// Source ID: https://www.pexels.com/photo/3965553/
export const featuredWorkImage: EditorialImageConfig = {
  src: "/images/model/img-05.jpg",
  alt: "Minimalist fashion campaign — model reclining in a neutral tailored suit in bright studio lighting",
};

// Photo 06: Latest Project Spotlight (16:9 Aspect Ratio)
// Source ID: https://www.pexels.com/photo/3965215/
export const latestProjectImage: EditorialImageConfig = {
  src: "/images/model/img-06.jpg",
  alt: "Transit series — model in outdoor urban environment carrying a beige shoulder bag",
};

