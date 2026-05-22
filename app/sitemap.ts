import { MetadataRoute } from "next";
import { siteMetadata } from "@/lib/content";

/**
 * Generates sitemap.xml dynamically using Next.js routes.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteMetadata.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
