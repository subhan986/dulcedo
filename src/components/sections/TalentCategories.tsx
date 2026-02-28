
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function TalentCategories() {
  const categories = ["MODELS (+)", "INFLUENCERS", "ATHLETES", "ENTERTAINERS", "GAMERS"];
  const img = PlaceHolderImages.find(p => p.id === "talent-5"); // Using an editorial portrait

  return (
    <section className="bg-white pt-96 pb-24 relative overflow-hidden">
      {/* Horizontal Black Bar - Positioned behind the first category */}
      <div className="absolute top-[420px] left-0 w-full h-[12vw] md:h-[8vw] lg:h-[7vw] bg-black z-0" />

      <div className="container mx-auto px-6 relative">
        <div className="relative z-10 flex flex-col items-center">
          {categories.map((cat, i) => (
            <div key={cat} className="relative group flex items-center justify-center">
              <h2 className={`text-[15vw] md:text-[11vw] lg:text-[10vw] font-black font-editorial leading-[0.8] tracking-[-0.06em] text-center select-none ${i === 0 ? 'text-white' : 'text-black'}`}>
                {cat === "MODELS (+)" ? (
                  <span className="flex items-start">
                    MODELS 
                    <span className="text-[0.4em] font-black ml-1 mt-[0.1em] tracking-tight">(+)</span>
                  </span>
                ) : (
                  cat
                )}
              </h2>
            </div>
          ))}
        </div>

        {/* Overlapping Image - Right side */}
        <div className="absolute right-[2%] md:right-[5%] lg:right-[10%] top-[30px] w-[35vw] md:w-[25vw] lg:w-[18vw] aspect-[3/4] z-20 shadow-[30px_30px_60px_-15px_rgba(0,0,0,0.3)] border border-white/10">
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
