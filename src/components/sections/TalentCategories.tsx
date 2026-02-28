
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function TalentCategories() {
  const categories = ["INFLUENCERS", "ATHLETES", "ENTERTAINERS", "GAMERS"];
  const img = PlaceHolderImages.find(p => p.id === "talent-5");

  return (
    <section className="bg-white pt-[380px] pb-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative">
        <div className="flex flex-col items-center">
          {/* First row with black bar background */}
          <div className="relative w-full flex items-center justify-center mb-[-1.5vw]">
             {/* The Black Bar spanning full viewport width */}
            <div className="absolute inset-y-0 -left-[100vw] -right-[100vw] bg-black z-0" />
            <h2 className="relative z-10 text-[14vw] md:text-[11vw] lg:text-[10vw] font-black font-editorial leading-[0.8] tracking-[-0.06em] text-white select-none py-6 uppercase">
              MODELS <span className="text-[0.4em] font-black tracking-tight align-top">(+)</span>
            </h2>
          </div>

          {/* Other rows */}
          <div className="flex flex-col items-center">
            {categories.map((cat) => (
              <h2 key={cat} className="text-[14vw] md:text-[11vw] lg:text-[10vw] font-black font-editorial leading-[0.8] tracking-[-0.06em] text-black select-none uppercase">
                {cat}
              </h2>
            ))}
          </div>
        </div>

        {/* Overlapping Image - Right side */}
        <div className="absolute right-[2%] md:right-[5%] lg:right-[10%] top-[-100px] w-[35vw] md:w-[25vw] lg:w-[18vw] aspect-[3/4] z-20 shadow-[30px_30px_60px_-15px_rgba(0,0,0,0.3)] border border-white/10 hidden md:block">
           <Image
              src={img?.imageUrl || "https://picsum.photos/seed/talent/600/800"}
              alt="Editorial Portrait"
              fill
              className="object-cover grayscale"
              data-ai-hint="fashion portrait"
           />
        </div>
      </div>

      {/* Bottom Agency Statement */}
      <div className="mt-40 px-6">
        <p className="text-[9px] md:text-[10px] font-black font-editorial tracking-tight text-center max-w-[500px] mx-auto uppercase leading-tight text-black">
          DULCEDO® IS A FULL-SERVICE TALENT MANAGEMENT AGENCY WITH TEAMS AND OFFICES <br className="hidden md:block" />
          IN LOS ANGELES, NEW YORK CITY, MIAMI, TORONTO AND MONTREAL.
        </p>
      </div>
    </section>
  );
}
