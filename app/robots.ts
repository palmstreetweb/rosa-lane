import { MetadataRoute } from "next";
import { siteMetadata } from "@/lib/content";

/**
 * Generates the robots.txt file dynamically using the centralized site configuration.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteMetadata.url}/sitemap.xml`,
  };
}
