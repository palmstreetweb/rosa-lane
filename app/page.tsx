import { Metadata } from "next";
import { siteMetadata, profile } from "@/lib/content";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import SelectWorks from "@/components/SelectWorks";
import LatestProject from "@/components/LatestProject";
import ClientList from "@/components/ClientList";
import Footer from "@/components/Footer";

// Create a small client-side wrapper to trigger scroll-reveal animation observer
import ScrollRevealInit from "./ScrollRevealInit";

export const metadata: Metadata = {
  title: siteMetadata.title,
  description: siteMetadata.description,
};

export default function Home() {
  // Construct Schema.org JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteMetadata.url}/#person`,
        "name": profile.name,
        "jobTitle": profile.role,
        "email": profile.email,
        "url": siteMetadata.url,
        "location": {
          "@type": "Place",
          "name": profile.location,
        },
        "sameAs": [
          profile.instagram,
          profile.linkedin
        ]
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteMetadata.url}/#profilepage`,
        "url": siteMetadata.url,
        "mainEntity": {
          "@id": `${siteMetadata.url}/#person`
        }
      }
    ]
  };

  return (
    <>
      {/* Schema.org Structured Metadata */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Client-side scroll observer initializer */}
      <ScrollRevealInit />

      {/* Page layout landmarks */}
      <Navigation />
      
      <main id="top" className="flex-grow">
        <Hero />
        <SelectWorks />
        <LatestProject />
        <ClientList />
      </main>

      <Footer />
    </>
  );
}
