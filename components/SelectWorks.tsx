"use client";

import { works, featuredBlurb, workImage1, workImage2, workImage3, featuredWorkImage } from "@/lib/content";
import { EditorialImage } from "./ImagePlaceholder";

export function SelectWorks() {
  return (
    <section
      id="works"
      className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 py-20 md:py-32 border-t border-ink/10"
    >
      {/* Section Header */}
      <div className="mb-16 md:mb-24 reveal-on-scroll">
        <h2 className="font-fraunces-italic italic text-2xl sm:text-3xl text-accent border-b border-accent/20 pb-2 inline-block">
          Select Works
        </h2>
      </div>

      {/* Scattered Thumbnail Gallery (Deliberate Off-Grid Layout) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start mb-24 md:mb-40">
        {/* Gallery Image 1: Tall 2:3 Ratio */}
        <div className="col-span-12 md:col-span-4 transform md:translate-y-16 reveal-on-scroll">
          <EditorialImage
            src={workImage1.src}
            alt={workImage1.alt}
            type="editorialTall"
            className="shadow-md"
          />
          <span className="block mt-3 text-xs font-sans font-bold tracking-widest text-ink/40 uppercase">
            [ Fig. 01 — Volume & Form ]
          </span>
        </div>

        {/* Gallery Image 2: Square 1:1 Ratio */}
        <div className="col-span-12 md:col-span-5 transform md:-translate-y-8 reveal-on-scroll delay-100">
          <EditorialImage
            src={workImage2.src}
            alt={workImage2.alt}
            type="square"
            className="shadow-md"
          />
          <span className="block mt-3 text-xs font-sans font-bold tracking-widest text-ink/40 uppercase">
            [ Fig. 02 — High Contrast ]
          </span>
        </div>

        {/* Gallery Image 3: Portrait 4:5 Ratio */}
        <div className="col-span-12 md:col-span-3 transform md:translate-y-24 reveal-on-scroll delay-200">
          <EditorialImage
            src={workImage3.src}
            alt={workImage3.alt}
            type="portrait"
            className="shadow-md"
          />
          <span className="block mt-3 text-xs font-sans font-bold tracking-widest text-ink/40 uppercase">
            [ Fig. 03 — Composition ]
          </span>
        </div>
      </div>

      {/* Oversized Inter-Black Category Typography List */}
      <div className="flex flex-col gap-4 sm:gap-6 md:gap-8 mb-24 md:mb-40">
        {works.map((work, index) => (
          <div
            key={index}
            className="group relative border-b border-ink/5 pb-4 md:pb-6 overflow-hidden reveal-on-scroll"
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <a
              href="#contact"
              className="inline-flex items-center w-full justify-between text-4xl sm:text-6xl md:text-7xl lg:text-8.5xl heavy-sans-heading text-ink group-hover:text-accent transition-transform duration-500 ease-out group-hover:translate-x-4 sm:group-hover:translate-x-8"
            >
              <span>{work}</span>
              <span className="font-fraunces-italic italic text-2xl sm:text-4xl md:text-5xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pr-4">
                →
              </span>
            </a>
          </div>
        ))}
      </div>

      {/* Featured Block: Large Landscape Image & Narrative Blurb */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
        {/* Landscape Image Left */}
        <div className="lg:col-span-8 reveal-on-scroll">
          <EditorialImage
            src={featuredWorkImage.src}
            alt={featuredWorkImage.alt}
            type="landscape"
            className="shadow-lg"
          />
          <span className="block mt-3 text-xs font-sans font-bold tracking-widest text-ink/40 uppercase">
            [ Featured Editorial — Milan Series ]
          </span>
        </div>

        {/* Narrative Copy Right */}
        <div className="lg:col-span-4 flex flex-col gap-6 text-sm sm:text-base text-ink font-sans font-medium leading-relaxed reveal-on-scroll delay-200">
          {featuredBlurb.map((para, index) => (
            <p key={index} className="relative pl-6 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-accent before:rounded-full">
              {para}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
export default SelectWorks;
