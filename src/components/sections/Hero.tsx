
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export default function Hero() {
  const heroImageIds = ["hero-logo", "talent-1", "talent-5", "article-1"];
  const heroImages = heroImageIds.map(id => PlaceHolderImages.find(img => img.id === id)).filter(Boolean);

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (heroImages.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  return (
    <section className="relative min-h-[80vh] md:min-h-screen bg-[#050505] flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Editorial Background Geometry */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        <div className="absolute top-0 left-0 w-full h-full border-t border-l border-primary/20 rotate-12 -translate-y-1/2 -translate-x-1/2 scale-150" />
        <div className="absolute bottom-0 right-0 w-full h-full border-b border-r border-primary/20 -rotate-12 translate-y-1/2 translate-x-1/2 scale-150" />
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto flex items-center justify-center gap-8 md:gap-24 lg:gap-32 translate-y-8 md:translate-y-12">
        {/* Left Branding Text */}
        <div className="hidden lg:block shrink-0">
          <div className="flex flex-col items-start gap-1">
            <span className="font-editorial text-[10px] tracking-[0.4em] text-primary font-bold uppercase">We Are</span>
          </div>
        </div>

        {/* Central Image Container */}
        <div className="relative w-[60vw] md:w-[25vw] lg:w-[18vw] aspect-[9/16] overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.8)] border border-white/5 bg-neutral-900 group">
          {heroImages.map((img, index) => (
            <div
              key={img?.id}
              className={cn(
                "absolute inset-0 transition-opacity duration-1000 ease-in-out",
                index === currentIndex ? "opacity-100 z-10 scale-100" : "opacity-0 z-0 scale-105"
              )}
            >
              <Image
                src={img?.imageUrl || ""}
                alt={img?.description || "Editorial Portrait"}
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                priority={index === 0}
                data-ai-hint={img?.imageHint}
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-20 pointer-events-none" />
        </div>

        {/* Right Branding Text */}
        <div className="hidden lg:block shrink-0">
          <div className="flex flex-col items-end gap-1">
            <span className="font-editorial text-[10px] tracking-[0.4em] text-primary font-bold uppercase">Dulcedo®</span>
          </div>
        </div>
      </div>
      
      {/* Mobile Branding Support */}
      <div className="lg:hidden mt-12 flex items-center justify-between w-full max-w-[60vw]">
        <span className="font-editorial text-[9px] tracking-[0.4em] text-primary font-bold">WE ARE</span>
        <span className="font-editorial text-[9px] tracking-[0.4em] text-primary font-bold uppercase">Dulcedo®</span>
      </div>

      {/* Slide Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        {heroImages.map((_, i) => (
          <div 
            key={i} 
            className={cn(
              "h-[1.5px] transition-all duration-500",
              i === currentIndex ? "w-8 bg-primary" : "w-4 bg-white/10"
            )} 
          />
        ))}
      </div>
    </section>
  );
}
