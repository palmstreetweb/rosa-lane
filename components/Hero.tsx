"use client";

import { profile, heroImage } from "@/lib/content";
import { EditorialImage } from "./ImagePlaceholder";

export function Hero() {
  return (
    <section
      id="info"
      className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 pt-8 pb-20 md:pb-32"
    >
      {/* Top Header metadata */}
      <div className="flex justify-between items-center mb-8 sm:mb-12 reveal-on-scroll">
        <a
          href={`mailto:${profile.email}`}
          className="text-xs sm:text-sm font-fraunces-italic italic text-ink hover:text-accent transition-colors underline-reveal"
        >
          {profile.email}
        </a>
        <span className="text-xs font-sans font-bold tracking-widest text-ink/60 uppercase">
          {profile.location}
        </span>
      </div>

      {/* Layered Overlapping Hero Composition */}
      <div className="relative grid grid-cols-12 items-center select-none py-8 sm:py-16 md:py-24">
        {/* Giant Serif word background */}
        <div className="col-span-12 row-start-1 z-0 pointer-events-none select-none reveal-on-scroll">
          <h1 className="hero-display-text text-center select-none">
            {profile.heroWord}
          </h1>
        </div>

        {/* Floating Portrait foreground image */}
        <div className="col-start-3 col-end-11 sm:col-start-4 sm:col-end-10 md:col-start-5 md:col-end-9 row-start-1 z-10 w-full max-w-[380px] mx-auto transform translate-y-[20%] sm:translate-y-[28%] md:translate-y-[35%] shadow-2xl reveal-on-scroll delay-200">
          <EditorialImage
            src={heroImage.src}
            alt={heroImage.alt}
            type="portrait"
            priority
          />
        </div>
      </div>

      {/* Asymmetric Profile Details & Bio */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 pt-36 sm:pt-48 md:pt-64 border-t border-ink/10 reveal-on-scroll">
        {/* Left Column: Signature Info */}
        <div className="md:col-span-5">
          <h2 className="text-sm font-sans font-black tracking-widest text-ink uppercase leading-none">
            {profile.name}
          </h2>
          <p className="text-lg sm:text-xl font-fraunces-italic italic text-accent mt-3">
            {profile.role}
          </p>
        </div>

        {/* Right Column: Narrative Biography */}
        <div className="md:col-span-7 flex flex-col gap-6 text-sm sm:text-base md:text-lg text-ink font-sans font-medium leading-relaxed max-w-2xl">
          {profile.bio.map((paragraph, index) => (
            <p key={index} className="reveal-on-scroll delay-100">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Hero;
