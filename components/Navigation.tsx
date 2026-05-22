"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/content";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-bg/85 backdrop-blur-md border-b border-ink/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 flex items-center justify-between">
        {/* Brand Logo in vivid accent */}
        <a
          href="#top"
          className="font-sans font-black tracking-tight text-xl sm:text-2xl text-accent transition-opacity hover:opacity-90"
        >
          {profile.name}
        </a>

        {/* Navigation Actions */}
        <nav className="flex items-center gap-8 sm:gap-12" aria-label="Main Navigation">
          <a
            href="#info"
            className="font-sans text-xs sm:text-sm font-black tracking-wider uppercase text-ink underline-reveal"
          >
            Info
          </a>
          <a
            href="#works"
            className="font-sans text-xs sm:text-sm font-black tracking-wider uppercase text-ink underline-reveal"
          >
            Select Works
          </a>
        </nav>
      </div>
    </header>
  );
}
export default Navigation;
