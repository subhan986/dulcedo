
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Hero() {
  const heroImg = PlaceHolderImages.find((img) => img.id === "hero-logo");

  return (
    <section className="relative min-h-screen bg-[#050505] flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Elegant Curved Background Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140vw] h-[140vw] border-[0.5px] border-primary/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110vw] h-[110vw] border-[0.5px] border-primary/10 rounded-full rotate-12" />
        <div className="absolute top-1/2 left-1/2 -translate-x-[60%] -translate-y-[40%] w-[160vw] h-[160vw] border-[0.5px] border-primary/5 rounded-full -rotate-6" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex items-center justify-center gap-16 md:gap-32">
        {/* Left Text */}
        <div className="hidden md:block">
          <span className="font-editorial text-[10px] tracking-[0.4em] text-primary font-bold">WE ARE</span>
        </div>

        {/* Central Image Container */}
        <div className="relative w-[80vw] md:w-[28vw] aspect-[3/4] overflow-hidden shadow-2xl">
          <Image
            src={heroImg?.imageUrl || "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80"}
            alt="Editorial Portrait"
            fill
            className="object-cover grayscale"
            priority
            data-ai-hint="editorial swimmer portrait"
          />
        </div>

        {/* Right Text */}
        <div className="hidden md:block">
          <span className="font-editorial text-[10px] tracking-[0.4em] text-primary font-bold uppercase">Dulcedo®</span>
        </div>
      </div>
      
      {/* Mobile Text Support */}
      <div className="md:hidden mt-12 flex space-x-12">
        <span className="font-editorial text-[10px] tracking-[0.4em] text-primary font-bold">WE ARE</span>
        <span className="font-editorial text-[10px] tracking-[0.4em] text-primary font-bold uppercase">Dulcedo®</span>
      </div>
    </section>
  );
}
