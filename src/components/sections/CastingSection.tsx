
"use client";

import { Button } from "@/components/ui/button";

export default function CastingSection() {
  return (
    <section className="bg-background py-32 border-t border-black/5">
      <div className="container mx-auto px-6 text-center">
        <div className="flex flex-col items-center max-w-4xl mx-auto">
          <h2 className="text-[8vw] md:text-[6vw] font-black font-editorial leading-[0.85] tracking-[-0.06em] mb-12 uppercase text-black">
            CAST YOUR<br />PROFILES
          </h2>
          
          <p className="text-[11px] font-black font-editorial text-black max-w-md mx-auto mb-10 leading-relaxed uppercase">
            Use our casting tool to build your dream cast. Browse talent profiles to create a lineup that reflects your campaign's voice, values, and vision.
          </p>
          
          <button className="bg-black text-white hover:bg-black/80 rounded-full px-8 py-3 font-editorial text-[10px] font-black tracking-tight transition-all uppercase">
            Go to My Cast
          </button>
        </div>
      </div>
    </section>
  );
}
