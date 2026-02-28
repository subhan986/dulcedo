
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
    <div className="relative">
      {/* Slideshow Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 overflow-hidden pt-20 bg-[#050505]">
        {/* Editorial Background Geometry */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] aspect-square border border-primary/10 rounded-full scale-150" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] aspect-square border border-primary/5 rounded-full" />
        </div>

        <div className="relative z-10 w-full flex items-center justify-center gap-12 md:gap-24 lg:gap-32">
          {/* Left Branding Text */}
          <div className="hidden lg:block shrink-0">
            <div className="flex flex-col items-start gap-1">
              <span className="font-editorial text-[10px] tracking-[0.6em] text-primary font-bold uppercase">We Are</span>
            </div>
          </div>

          {/* Central Image Container - 9:16 Aspect Ratio */}
          <div className="relative w-[50vw] md:w-[20vw] lg:w-[15vw] aspect-[9/16] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.9)] border border-white/5 bg-neutral-900 group">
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
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-20 pointer-events-none" />
          </div>

          {/* Right Branding Text */}
          <div className="hidden lg:block shrink-0">
            <div className="flex flex-col items-end gap-1">
              <span className="font-editorial text-[10px] tracking-[0.6em] text-primary font-bold uppercase">Dulcedo®</span>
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

      {/* Culture Statement Section - Merged with Hero */}
      <section className="relative py-32 px-6 flex flex-col items-center justify-center overflow-hidden bg-[#050505]">
        {/* Continued Geometry */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
           <div className="absolute top-1/2 left-0 w-[100%] aspect-square border-l border-primary/20 rounded-full -translate-x-1/2" />
        </div>

        <div className="container mx-auto max-w-6xl text-center relative z-10">
          <h2 className="font-editorial text-[7vw] md:text-[6.5vw] lg:text-[5.5vw] font-black leading-[0.9] tracking-[-0.04em] text-primary mb-24">
            WE ELEVATE VOICES<br />
            THAT SHAPE<br />
            CULTURE: BUILDING<br />
            INFLUENCE, IMPACT,<br />
            AND LASTING<br />
            LEGACY.
          </h2>

          {/* Branding Block Box - Elongated and overlapping the next section */}
          <div className="relative mx-auto w-full max-w-lg bg-primary pt-20 pb-32 px-10 flex flex-col items-center -mb-48 z-20 shadow-2xl">
             <span className="text-4xl md:text-5xl font-light tracking-tight text-black font-serif uppercase mb-8">
              DULCEDO
            </span>
            <p className="text-black font-editorial text-[10px] leading-relaxed tracking-widest font-bold max-w-[280px] uppercase text-center">
              DULCEDO® IS A CULTURE-FIRST AGENCY ELEVATING TALENT THROUGH BRAND PARTNERSHIPS, CREATIVE GROWTH, AND GLOBAL INFLUENCE.
            </p>
            
            {/* Visual transition element at the bottom of the box */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
               <div className="w-10 h-10 border border-black/20 rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
