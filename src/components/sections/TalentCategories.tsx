
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { name: "MODELS", hasPlus: true, imageId: "talent-1" },
  { name: "INFLUENCERS", hasPlus: false, imageId: "talent-2" },
  { name: "ATHLETES", hasPlus: false, imageId: "talent-3" },
  { name: "ENTERTAINERS", hasPlus: false, imageId: "talent-5" },
  { name: "GAMERS", hasPlus: false, imageId: "talent-4" },
];

export default function TalentCategories() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Update mouse position for floating image effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="bg-white py-60 relative overflow-hidden flex flex-col items-center justify-center min-h-screen">
      
      {/* Floating Image on Hover */}
      <div 
        className="pointer-events-none fixed z-50 transition-all duration-300 ease-out"
        style={{ 
          opacity: hoveredIndex !== null ? 1 : 0,
          left: mousePos.x,
          top: mousePos.y,
          transform: `translate(-50%, -50%) rotate(${hoveredIndex !== null ? (hoveredIndex % 2 === 0 ? 4 : -4) : 0}deg) scale(${hoveredIndex !== null ? 1 : 0.8})`
        }}
      >
        <div className="relative w-[280px] md:w-[380px] aspect-[3/4] overflow-hidden shadow-[0_60px_100px_rgba(0,0,0,0.5)] border-[12px] border-white bg-neutral-200">
          {CATEGORIES.map((cat, idx) => {
            const img = PlaceHolderImages.find(p => p.id === cat.imageId);
            return (
              <Image
                key={cat.name}
                src={img?.imageUrl || ""}
                alt={cat.name}
                fill
                className={cn(
                  "object-cover transition-opacity duration-500",
                  hoveredIndex === idx ? "opacity-100" : "opacity-0"
                )}
                data-ai-hint="editorial portrait"
              />
            );
          })}
        </div>
      </div>

      {/* Categories List */}
      <div className="w-full relative z-10">
        <div className="flex flex-col">
          {CATEGORIES.map((cat, idx) => (
            <div
              key={cat.name}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative w-full group cursor-pointer py-6 md:py-8 transition-colors duration-300"
            >
              {/* The "Line" - Hover Background */}
              <div 
                className={cn(
                  "absolute inset-0 bg-black transition-all duration-500 ease-out -z-10 origin-center",
                  hoveredIndex === idx ? "opacity-100 scale-y-110" : "opacity-0 scale-y-0"
                )}
              />
              
              <div className="container mx-auto px-6 flex justify-center">
                <h2 
                  className={cn(
                    "text-[12vw] md:text-[10vw] font-black font-editorial leading-[0.75] tracking-[-0.06em] transition-all duration-500 uppercase select-none mix-blend-difference text-white",
                    hoveredIndex === idx ? "scale-105" : "scale-100"
                  )}
                >
                  {cat.name}
                  {cat.hasPlus && (
                    <span className="text-[0.4em] font-black tracking-tighter align-top ml-2">(+)</span>
                  )}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Agency Statement */}
      <div className="mt-40 px-6 relative z-10">
        <p className="text-[10px] font-black font-editorial tracking-[0.2em] text-center max-w-[900px] mx-auto uppercase leading-tight text-black/30">
          DULCEDO® IS A FULL-SERVICE TALENT MANAGEMENT AGENCY WITH TEAMS AND OFFICES IN LOS ANGELES, NEW YORK CITY, MIAMI, TORONTO AND MONTREAL.
        </p>
      </div>
    </section>
  );
}
