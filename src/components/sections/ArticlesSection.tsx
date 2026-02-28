
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const ARTICLES = [
  { 
    id: "article-1", 
    title: "DULCEDO x Milano Cortina 2026 Winter Olympics Recap", 
    categories: ["ANNOUNCEMENTS & MILESTONES", "ATHLETES", "PRESS, MEDIA & AWARDS", "TALENT SPOTLIGHTS", "CAMPAIGNS & PARTNERSHIPS"] 
  },
  { 
    id: "article-2", 
    title: "THE FUTURE OF DIGITAL INFLUENCE IN FASHION", 
    categories: ["INSIGHTS", "MODELS", "TRENDS"] 
  },
  { 
    id: "article-3", 
    title: "CREATIVE DIRECTION: THE NEW ERA OF BRANDING", 
    categories: ["AGENCY", "CREATIVE", "NEWSROOM"] 
  },
];

export default function ArticlesSection() {
  return (
    <section className="bg-background py-32 px-6">
      <div className="container mx-auto max-w-[1600px]">
        {/* Editorial Heading - Exact Match to Reference */}
        <div className="relative w-full flex flex-col items-center justify-center mb-32 min-h-[15vw]">
          {/* Horizontal Strike-through line */}
          <div className="absolute w-full h-[1px] bg-black/20 top-1/2 -translate-y-1/2 z-0" />
          
          <div className="relative z-10 flex flex-col items-center justify-center">
            <span className="font-script text-[8vw] md:text-[6.5vw] text-black italic leading-none -mb-[0.1em] z-20 select-none">
              Latest
            </span>
            <h2 className="font-editorial font-bold text-[8vw] md:text-[6.5vw] leading-[0.8] tracking-tighter uppercase text-black select-none">
              ARTICLES
            </h2>
          </div>
        </div>

        {/* Article Feed */}
        <div className="flex flex-col space-y-20 max-w-[1200px] mx-auto">
          {ARTICLES.map((article) => {
            const img = PlaceHolderImages.find(p => p.id === article.id);
            return (
              <div key={article.id} className="flex flex-col md:flex-row gap-8 md:gap-16 group cursor-pointer border-t border-black/5 pt-12 first:border-t-0 first:pt-0">
                {/* Article Image - 16:9 Aspect Ratio */}
                <div className="w-full md:w-1/3 aspect-video relative overflow-hidden bg-neutral-200 border border-black/5">
                  <Image
                    src={img?.imageUrl || ""}
                    alt={article.title}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                    data-ai-hint={img?.imageHint}
                  />
                </div>

                {/* Article Content */}
                <div className="w-full md:w-2/3 flex flex-col justify-start pt-2">
                  <h3 className="text-xl md:text-2xl font-black font-editorial leading-[1.1] mb-6 uppercase tracking-tight group-hover:text-primary transition-colors duration-300">
                    {article.title}
                  </h3>
                  
                  {/* Category Labels - Clinical Editorial Style */}
                  <div className="flex flex-wrap gap-x-6 gap-y-2">
                    {article.categories.map((cat, idx) => (
                      <span 
                        key={idx} 
                        className="text-[9px] md:text-[10px] font-editorial font-black tracking-[0.15em] text-black uppercase opacity-60 group-hover:opacity-100 transition-opacity"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center mt-32">
          <button className="font-editorial font-black text-[12px] tracking-[0.3em] uppercase border-b border-black pb-1 hover:text-primary hover:border-primary transition-all">
            VIEW ALL ARTICLES
          </button>
        </div>
      </div>
    </section>
  );
}
