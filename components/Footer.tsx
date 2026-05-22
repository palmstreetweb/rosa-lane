"use client";

import { footer, profile } from "@/lib/content";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="bg-bg text-ink border-t border-ink/10 py-20 md:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 flex flex-col items-start">
        {/* Contact Tagline */}
        <span className="font-sans text-xs sm:text-sm font-black tracking-widest text-ink/40 uppercase reveal-on-scroll">
          [ Say Hello / Collaborate ]
        </span>

        {/* Large Email Link */}
        <div className="mt-4 mb-16 reveal-on-scroll delay-100">
          <a
            href={`mailto:${footer.email}`}
            className="font-serif text-3xl sm:text-5xl md:text-6xl text-ink hover:text-accent transition-colors duration-300 underline-reveal"
          >
            {footer.email}
          </a>
        </div>

        {/* Oversized Brand Display Text */}
        <div className="w-full overflow-hidden mb-16 select-none pointer-events-none reveal-on-scroll">
          <h2 className="font-serif text-7xl sm:text-11vw md:text-12xl text-accent font-black tracking-tighter leading-none select-none uppercase">
            {footer.name}
          </h2>
        </div>

        {/* Socials & Small Print Bottom Row */}
        <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-10 pt-8 border-t border-ink/5 reveal-on-scroll">
          {/* Social Links */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            <a
              href={profile.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-xs sm:text-sm font-black tracking-wider uppercase text-ink hover:text-accent transition-colors underline-reveal"
            >
              Instagram
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-xs sm:text-sm font-black tracking-wider uppercase text-ink hover:text-accent transition-colors underline-reveal"
            >
              LinkedIn
            </a>
          </div>

          {/* Legal / Template Credit */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-xs font-sans font-bold text-ink/50 uppercase tracking-widest">
            <span>© {currentYear} ROSA LANE</span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-ink/20"></span>
            <span>{footer.smallPrint}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
