
"use client";

import { useState } from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { name: "MODELS", hasPlus: true, imageId: "talent-1" },
  { name: "INFLUENCERS", hasPlus: false, imageId: "talent-2" },
  { name: "ATHLETES", hasPlus: false, imageId: "talent-3" },
  { name: "ENTERTAINERS", hasPlus: false, imageId: "talent-4" },
  { name: "GAMERS", hasPlus: false, imageId: "talent-5" },
];

export default function TalentCategories() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="bg-white py-64 md:py-80 relative overflow-hidden flex flex-col items-center justify-center min-h-[100vh]">
      
      <div className="container mx-auto px-6 relative flex flex-col items-center justify-center">
        {/* Categories Stack */}
        <div className="relative z-10 flex flex-col items-center w-full">
          <div className="flex flex-col w-full max-w-[800px]">
            {CATEGORIES.map((cat, idx) => (
              <div
                key={cat.name}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative w-full group cursor-pointer py-2 md:py-3 flex justify-center"
              >
                {/* Full-width Inversion Background */}
                <div 
                  className={cn(
                    "absolute top-0 left-1/2 -translate-x-1/2 w-[100vw] h-full bg-black transition-transform duration-500 ease-in-out -z-10 scale-y-0 group-hover:scale-y-100",
                    hoveredIndex === idx ? "opacity-100" : "opacity-0"
                  )}
                />
                
                <h2 
                  className={cn(
                    "text-[7vw] md:text-[5.5vw] font-bold font-editorial leading-[0.8] tracking-[-0.08em] transition-all duration-500 uppercase select-none text-center mix-blend-difference",
                    hoveredIndex === idx ? "text-white" : "text-black"
                  )}
                >
                  {cat.name}
                  {cat.hasPlus && (
                    <span className="text-[0.4em] font-bold tracking-tighter align-top ml-1 text-inherit">(+)</span>
                  )}
                </h2>

                {/* Individual Editorial Portrait - Anchored to row vertical center */}
                <div 
                  className={cn(
                    "absolute right-[-15%] top-1/2 -translate-y-1/2 pointer-events-none z-20 transition-all duration-500 ease-out hidden xl:block",
                    hoveredIndex === idx ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
                  )}
                >
                  <div className="relative w-[150px] aspect-[3/4] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.3)] border-[6px] border-white bg-neutral-100">
                    {(() => {
                      const img = PlaceHolderImages.find(p => p.id === cat.imageId);
                      return (
                        <Image
                          src={img?.imageUrl || ""}
                          alt={cat.name}
                          fill
                          className="object-cover grayscale"
                          data-ai-hint="editorial portrait"
                        />
                      );
                    })()}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Minimal Agency Statement */}
          <div className="mt-24 px-6 text-center max-w-[800px]">
            <p className="text-[11px] font-bold font-editorial tracking-[0.4em] uppercase leading-relaxed text-black/20">
              DULCEDO® IS A FULL-SERVICE TALENT MANAGEMENT AGENCY OPERATING GLOBALLY FROM NEW YORK, LOS ANGELES, AND MONTREAL.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
