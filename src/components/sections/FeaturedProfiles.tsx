
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const PROFILES = [
  { id: "talent-1", name: "ALEXA BLISS", reach: "1.2M", role: "MODEL" },
  { id: "talent-2", name: "MARCUS KANE", reach: "850K", role: "INFLUENCER" },
  { id: "talent-3", name: "ELENA ROSSI", reach: "2.4M", role: "ATHLETE" },
  { id: "talent-4", name: "JORDAN SMITH", reach: "4.1M", role: "GAMER" },
  { id: "talent-5", name: "SOPHIE CHEN", reach: "1.8M", role: "ENTERTAINER" },
  { id: "talent-6", name: "LUCAS MÜLLER", reach: "620K", role: "MODEL" },
];

export default function FeaturedProfiles() {
  return (
    <section className="bg-white py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Editorial Heading Structure */}
        <div className="relative w-full flex flex-col items-center justify-center mb-40">
          {/* Thin background line */}
          <div className="absolute top-[65%] left-[-10vw] right-[-10vw] h-[1px] bg-black/10 z-0" />
          
          <div className="relative z-10 flex flex-col items-center">
            <span className="font-script text-[10vw] md:text-[8vw] lg:text-[6vw] text-black italic -mb-[0.45em] z-20 ml-[-12%] leading-none">
              Featured
            </span>
            <h2 className="font-editorial font-black text-[15vw] md:text-[12vw] lg:text-[10vw] leading-none tracking-tighter uppercase text-black z-10">
              PROFILES
            </h2>
          </div>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-20">
          {PROFILES.map((profile, i) => {
            const img = PlaceHolderImages.find((p) => p.id === profile.id);
            return (
              <div key={i} className="flex flex-col group cursor-pointer">
                {/* Profile Header: Info above image */}
                <div className="flex justify-between items-end mb-4 border-b border-black/5 pb-3">
                  <div className="flex flex-col">
                    <h3 className="font-editorial font-black text-[14px] md:text-[16px] tracking-tight uppercase">
                      {profile.name}
                    </h3>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="font-editorial font-bold text-[8px] tracking-tighter text-black/40 uppercase leading-none mb-1">
                      SOCIAL REACH
                    </span>
                    <span className="font-editorial font-black text-[12px] tracking-tighter text-black uppercase leading-none">
                      {profile.reach}
                    </span>
                  </div>
                </div>

                {/* Portrait Frame */}
                <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100 border border-black/5">
                  <Image
                    src={img?.imageUrl || "https://picsum.photos/seed/talent/600/800"}
                    alt={profile.name}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105 grayscale hover:grayscale-0"
                    data-ai-hint={img?.imageHint}
                  />
                  
                  {/* Subtle overlay on hover */}
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
