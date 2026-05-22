"use client";

import { latestProject, latestProjectImage } from "@/lib/content";
import { EditorialImage } from "./ImagePlaceholder";

export function LatestProject() {
  return (
    <section className="w-full bg-bg-alt py-20 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center">
          {/* Image Left */}
          <div className="md:col-span-7 reveal-on-scroll">
            <EditorialImage
              src={latestProjectImage.src}
              alt={latestProjectImage.alt}
              type="landscape"
              className="shadow-md"
            />
          </div>

          {/* Project Details Right */}
          <div className="md:col-span-5 flex flex-col justify-center reveal-on-scroll delay-200">
            <span className="font-fraunces-italic italic text-xl md:text-2xl text-accent leading-none">
              {latestProject.label}
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl text-ink tracking-tight mt-3 mb-4 leading-none">
              {latestProject.title}
            </h3>
            <div className="w-12 h-[1px] bg-accent/40 my-2"></div>
            <p className="font-sans text-xs sm:text-sm font-bold uppercase tracking-wider text-ink/60 mt-2">
              {latestProject.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
export default LatestProject;
