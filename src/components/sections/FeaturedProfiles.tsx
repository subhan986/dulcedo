
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const PROFILES = [
  { id: "talent-1", name: "CHLOE CHRISTIAN", reach: "276.5K", type: "small" },
  { id: "talent-2", name: "ASHTEN BARNES", reach: "432.7K", type: "large" },
  { id: "talent-3", name: "MILLY KEURNA", reach: "2.8K", type: "small" },
  { id: "talent-4", name: "CINDY COURNOYER", reach: "287K", type: "medium" },
  { id: "talent-5", name: "SHINA NOVALINGA", reach: "6.7M", type: "medium" },
  { id: "talent-6", name: "RACHEL LEVIN", reach: "22.8M", type: "small" },
  { id: "talent-7", name: "ASHLEY BENSON", reach: "24.4M", type: "large" },
  { id: "talent-8", name: "ALYCEA ADAMS", reach: "1.3M", type: "small" },
];

export default function FeaturedProfiles() {
  return (
    <section className="bg-background pt-16 pb-32 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16 items-start">
          
          {/* Row 1 */}
          <ProfileCard profile={PROFILES[0]} />
          <ProfileCard profile={PROFILES[1]} />
          <ProfileCard profile={PROFILES[2]} />

          {/* Row 2 */}
          <ProfileCard profile={PROFILES[3]} />
          <div className="h-full flex items-center justify-center py-20">
            <p className="text-[11px] font-black font-editorial tracking-[0.02em] leading-relaxed text-black max-w-[220px] text-center uppercase">
              Dulcedo® crafts career-defining strategies that turn individuality into sustained success.
            </p>
          </div>
          <ProfileCard profile={PROFILES[4]} />

          {/* Row 3 */}
          <ProfileCard profile={PROFILES[5]} />
          <ProfileCard profile={PROFILES[6]} />
          <ProfileCard profile={PROFILES[7]} />
        </div>
      </div>
    </section>
  );
}

function ProfileCard({ profile }: { profile: any }) {
  const img = PlaceHolderImages.find((p) => p.id === profile.id);
  
  const aspectClass = profile.type === 'large' ? 'aspect-[2/3]' : profile.type === 'medium' ? 'aspect-[4/5]' : 'aspect-[3/4]';
  const widthClass = profile.type === 'large' ? 'w-full' : 'w-[90%] mx-auto';

  return (
    <div className={`flex flex-col group cursor-pointer ${widthClass}`}>
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-editorial font-black text-[10px] tracking-tight uppercase">
          {profile.name}
        </h3>
        <div className="flex flex-col items-end">
          <span className="font-editorial font-black text-[7px] tracking-tight text-black/40 uppercase leading-none mb-1">
            SOCIAL REACH
          </span>
          <span className="font-editorial font-black text-[10px] tracking-tight text-black uppercase leading-none">
            {profile.reach}
          </span>
        </div>
      </div>

      <div className={`relative ${aspectClass} overflow-hidden bg-neutral-200`}>
        <Image
          src={img?.imageUrl || "https://picsum.photos/seed/talent/600/800"}
          alt={profile.name}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
          data-ai-hint={img?.imageHint}
        />
      </div>
    </div>
  );
}
