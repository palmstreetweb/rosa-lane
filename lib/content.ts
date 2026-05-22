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
