"use client";

import { clientList } from "@/lib/content";

export function ClientList() {
  return (
    <section
      id="clients"
      className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 py-20 md:py-32"
    >
      {/* Section Header */}
      <div className="mb-12 md:mb-20 reveal-on-scroll">
        <h2 className="font-fraunces-italic italic text-2xl sm:text-3xl text-accent border-b border-accent/20 pb-2 inline-block">
          Client List
        </h2>
      </div>

      {/* Row Table */}
      <div className="flex flex-col border-b border-ink/10">
        {clientList.map((client, index) => (
          <div
            key={index}
            className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 sm:py-12 border-t border-ink/10 items-baseline group hover:bg-ink/[0.01] transition-colors duration-300 reveal-on-scroll"
            style={{ transitionDelay: `${index * 50}ms` }}
          >
            {/* Left Column: Role and Year */}
            <div className="md:col-span-5 flex items-center gap-3">
              <span className="font-sans text-xs sm:text-sm font-black tracking-wider uppercase text-ink/50">
                {client.year}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent/30"></span>
              <span className="font-sans text-xs sm:text-sm font-black tracking-wider uppercase text-ink/70">
                {client.role}
              </span>
            </div>

            {/* Right Column: Project Name */}
            <div className="md:col-span-7">
              <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl text-ink tracking-tight leading-none group-hover:text-accent transition-colors duration-400">
                {client.project}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default ClientList;
