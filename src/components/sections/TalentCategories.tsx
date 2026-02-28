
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
      
      <div className="container mx-auto px-6 relative flex items-center justify-center">
        {/* Categories Stack */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="flex flex-col w-full max-w-[800px]">
            {CATEGORIES.map((cat, idx) => (
              <div
                key={cat.name}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative w-full group cursor-pointer py-0.5 md:py-1 flex justify-center overflow-hidden"
              >
                {/* Full-width Inversion Background */}
                <div 
                  className={cn(
                    "absolute inset-x-0 h-full bg-black transition-transform duration-500 ease-in-out -z-10 scale-y-0 group-hover:scale-y-110",
                    hoveredIndex === idx ? "opacity-100" : "opacity-0"
                  )}
                />
                
                <h2 
                  className={cn(
                    "text-[7.5vw] md:text-[6vw] font-bold font-editorial leading-[0.8] tracking-[-0.08em] transition-all duration-500 uppercase select-none text-center mix-blend-difference",
                    hoveredIndex === idx ? "text-white" : "text-black"
                  )}
                >
                  {cat.name}
                  {cat.hasPlus && (
                    <span className="text-[0.4em] font-bold tracking-tighter align-top ml-1 text-inherit">(+)</span>
                  )}
                </h2>
              </div>
            ))}
          </div>

          {/* Minimal Agency Statement */}
          <div className="mt-48 px-6 text-center max-w-[800px]">
            <p className="text-[9px] font-bold font-editorial tracking-[0.4em] uppercase leading-relaxed text-black/20">
              DULCEDO® IS A FULL-SERVICE TALENT MANAGEMENT AGENCY OPERATING GLOBALLY FROM NEW YORK, LOS ANGELES, AND MONTREAL.
            </p>
          </div>
        </div>

        {/* Static Image Reveal - Positioned straight at the right, vertically aligned with hover */}
        <div 
          className={cn(
            "absolute right-0 lg:right-[10%] top-1/2 -translate-y-1/2 pointer-events-none z-20 transition-all duration-700 ease-in-out hidden xl:block",
            hoveredIndex !== null ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
          )}
          style={{
            transform: hoveredIndex !== null 
              ? `translateY(calc(-50% + ${(hoveredIndex - (CATEGORIES.length - 1) / 2) * 6}vw))` 
              : 'translateY(-50%)'
          }}
        >
          <div className="relative w-[180px] aspect-[3/4] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.4)] border-[8px] border-white bg-neutral-100">
            {CATEGORIES.map((cat, idx) => {
              const img = PlaceHolderImages.find(p => p.id === cat.imageId);
              return (
                <Image
                  key={cat.name}
                  src={img?.imageUrl || ""}
                  alt={cat.name}
                  fill
                  className={cn(
                    "object-cover transition-opacity duration-500 grayscale",
                    hoveredIndex === idx ? "opacity-100" : "opacity-0"
                  )}
                  data-ai-hint="editorial portrait"
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
