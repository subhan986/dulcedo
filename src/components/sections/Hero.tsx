
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Hero() {
  const heroImg = PlaceHolderImages.find((img) => img.id === "hero-logo");

  return (
    <section className="relative min-h-screen bg-black flex flex-col items-center justify-center text-center px-6 pt-32 pb-24 overflow-hidden">
      {/* Abstract background details */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-primary/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] border border-primary/10 rounded-full" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        <div className="w-48 h-64 relative mb-16 grayscale hover:grayscale-0 transition-all duration-700 border border-primary/30">
          <Image
            src={heroImg?.imageUrl || "https://picsum.photos/seed/hero/400/600"}
            alt="Dulcedo Hero"
            fill
            className="object-cover"
            data-ai-hint={heroImg?.imageHint}
          />
        </div>

        <h1 className="text-4xl md:text-7xl font-black font-editorial leading-[0.9] gold-gradient mb-12 max-w-4xl tracking-tighter">
          WE ELEVATE VOICES THAT SHAPE CULTURE: BUILDING INFLUENCE, IMPACT, AND LASTING LEGACY.
        </h1>

        <div className="bg-primary px-8 py-4 border border-black group cursor-pointer hover:bg-white transition-colors duration-300">
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold tracking-[0.2em] text-black font-editorial">DULCEDO</span>
            <span className="text-[8px] tracking-[0.4em] text-black/70 font-editorial">MANAGEMENT</span>
          </div>
        </div>
      </div>
    </section>
  );
}
