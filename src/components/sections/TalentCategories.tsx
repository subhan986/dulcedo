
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
    <section className="bg-white py-64 md:py-80 relative overflow-hidden flex flex-col items-center justify-center min-h-[100vh]">
      
      {/* Floating Image Reveal - Only visible on desktop hover */}
      <div 
        className="pointer-events-none fixed z-50 transition-all duration-300 ease-out hidden md:block"
        style={{ 
          opacity: hoveredIndex !== null ? 1 : 0,
          left: mousePos.x,
          top: mousePos.y,
          transform: `translate(-50%, -50%) rotate(${hoveredIndex !== null ? (hoveredIndex % 2 === 0 ? 3 : -3) : 0}deg) scale(${hoveredIndex !== null ? 0.9 : 0.7})`
        }}
      >
        <div className="relative w-[260px] aspect-[3/4] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.4)] border-[8px] border-white bg-neutral-100">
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

      {/* Categories Stack */}
      <div className="w-full relative z-10 flex flex-col items-center">
        <div className="flex flex-col w-full max-w-[1200px]">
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
                  "text-[7.5vw] md:text-[6vw] font-black font-editorial leading-[0.8] tracking-[-0.08em] transition-all duration-500 uppercase select-none text-center",
                  hoveredIndex === idx ? "text-white scale-105" : "text-black scale-100"
                )}
              >
                {cat.name}
                {cat.hasPlus && (
                  <span className="text-[0.4em] font-black tracking-tighter align-top ml-1 text-inherit">(+)</span>
                )}
              </h2>
            </div>
          ))}
        </div>

        {/* Minimal Agency Statement */}
        <div className="mt-48 px-6 text-center max-w-[800px]">
          <p className="text-[9px] font-black font-editorial tracking-[0.4em] uppercase leading-relaxed text-black/20">
            DULCEDO® IS A FULL-SERVICE TALENT MANAGEMENT AGENCY OPERATING GLOBALLY FROM NEW YORK, LOS ANGELES, AND MONTREAL.
          </p>
        </div>
      </div>
    </section>
  );
}
