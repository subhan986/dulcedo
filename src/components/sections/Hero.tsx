
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export default function Hero() {
  // Use a selection of high-quality editorial images for the slideshow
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
      {/* Elegant Curved Background Lines - Subtle Depth */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160vw] h-[160vw] border-[0.5px] border-primary/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-[45%] -translate-y-[55%] w-[130vw] h-[130vw] border-[0.5px] border-primary/10 rounded-full rotate-45" />
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto flex items-center justify-center gap-8 md:gap-16 lg:gap-24 translate-y-12">
        {/* Left Branding Text */}
        <div className="hidden lg:block shrink-0">
          <div className="flex flex-col items-start gap-1">
            <span className="font-editorial text-[9px] tracking-[0.5em] text-primary/60 font-bold uppercase">Heritage</span>
            <span className="font-editorial text-[11px] tracking-[0.6em] text-primary font-bold">EST. 2008</span>
          </div>
        </div>

        {/* Central Image Container with Crossfade - Adjusted to 9:16 and smaller width */}
        <div className="relative w-[50vw] md:w-[20vw] lg:w-[15vw] aspect-[9/16] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,1)] border border-white/5 bg-neutral-900 group">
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
          
          {/* Overlay gradient for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-20 pointer-events-none" />
        </div>

        {/* Right Branding Text */}
        <div className="hidden lg:block shrink-0">
          <div className="flex flex-col items-end gap-1">
            <span className="font-editorial text-[9px] tracking-[0.5em] text-primary/60 font-bold uppercase">Agency</span>
            <span className="font-editorial text-[11px] tracking-[0.6em] text-primary font-bold uppercase">Dulcedo®</span>
          </div>
        </div>
      </div>
      
      {/* Mobile Branding Support */}
      <div className="lg:hidden mt-20 flex items-center justify-between w-full max-w-[50vw]">
        <span className="font-editorial text-[9px] tracking-[0.4em] text-primary font-bold">EST. 2008</span>
        <span className="font-editorial text-[9px] tracking-[0.4em] text-primary font-bold uppercase">Dulcedo®</span>
      </div>

      {/* Slide Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        {heroImages.map((_, i) => (
          <div 
            key={i} 
            className={cn(
              "h-[1.5px] transition-all duration-500",
              i === currentIndex ? "w-8 bg-primary" : "w-4 bg-white/20"
            )} 
          />
        ))}
      </div>
    </section>
  );
}
