
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const PROFILES = [
  { id: "talent-1", name: "ALEXA BLISS", role: "MODEL", size: "col-span-1 row-span-1" },
  { id: "talent-2", name: "MARCUS KANE", role: "INFLUENCER", size: "col-span-1 row-span-2" },
  { id: "talent-3", name: "ELENA ROSSI", role: "ATHLETE", size: "col-span-1 row-span-1" },
  { id: "talent-4", name: "JORDAN SMITH", role: "GAMER", size: "col-span-1 row-span-1" },
  { id: "talent-5", name: "SOPHIE CHEN", role: "ENTERTAINER", size: "col-span-1 row-span-2" },
  { id: "talent-6", name: "LUCAS MÜLLER", role: "MODEL", size: "col-span-1 row-span-1" },
];

export default function FeaturedProfiles() {
  return (
    <section className="bg-white py-24">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-center mb-16 gap-4">
          <div className="h-[1px] bg-black/10 flex-grow" />
          <h2 className="text-4xl md:text-6xl text-center whitespace-nowrap">
            <span className="font-script lowercase">Featured</span> <span className="font-editorial font-black">PROFILES</span>
          </h2>
          <div className="h-[1px] bg-black/10 flex-grow" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 auto-rows-[300px] md:auto-rows-[400px]">
          {PROFILES.map((profile, i) => {
            const img = PlaceHolderImages.find((p) => p.id === profile.id);
            return (
              <div key={i} className={`${profile.size} relative group overflow-hidden bg-muted`}>
                <Image
                  src={img?.imageUrl || "https://picsum.photos/seed/talent/600/800"}
                  alt={profile.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  data-ai-hint={img?.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-8 flex flex-col justify-end">
                  <span className="text-primary font-editorial text-xs tracking-widest mb-1">{profile.role}</span>
                  <h3 className="text-white font-editorial text-2xl font-black">{profile.name}</h3>
                </div>
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-8 h-8 rounded-full border border-white/50 flex items-center justify-center">
                    <div className="w-1 h-1 bg-white rounded-full" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
