
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const ARTICLES = [
  { 
    id: "article-1", 
    title: "DULCEDO x Milano Cortina 2026 Winter Olympics Recap", 
    categories: ["ANNOUNCEMENTS & MILESTONES", "ATHLETES", "PRESS, MEDIA & AWARDS", "TALENT SPOTLIGHTS", "CAMPAIGNS & PARTNERSHIPS"],
    layout: "left-large"
  },
  { 
    id: "article-2", 
    title: "How Cole Rolland's \"Breathing\" Redefines Independent Music Talent in 2026", 
    categories: ["INFLUENCERS", "ENTERTAINERS", "TALENT SPOTLIGHTS"],
    layout: "right-small"
  },
  { 
    id: "article-3", 
    title: "Creator Economy Leadership 2026: Kevin Cooney at Web Summit Qatar", 
    categories: ["TALENT SPOTLIGHTS", "INFLUENCERS", "ENTERTAINERS"],
    layout: "left-small"
  },
  { 
    id: "article-4", 
    title: "Monsters Took Over Montreal: Inside Dulcedo's Electrifying Halloween Takeover at Flyjin", 
    categories: ["EVENTS & ACTIVATIONS", "CAMPAIGNS & PARTNERSHIPS"],
    layout: "full-featured"
  },
];

export default function ArticlesSection() {
  return (
    <section className="bg-background py-32 px-6">
      <div className="container mx-auto max-w-[1400px]">
        {/* Editorial Heading */}
        <div className="relative w-full flex flex-col items-center justify-center mb-40 min-h-[15vw]">
          <div className="absolute w-full h-[1.5px] bg-black/20 top-1/2 -translate-y-1/2 z-0" />
          
          <div className="relative z-10 flex flex-col items-center justify-center">
            <span className="font-script text-[8vw] md:text-[6.5vw] text-black italic leading-none -mb-[0.4em] z-20 select-none">
              Latest
            </span>
            <h2 className="font-editorial font-bold text-[8vw] md:text-[6.5vw] leading-[0.8] tracking-tighter uppercase text-black select-none">
              ARTICLES
            </h2>
          </div>
        </div>

        {/* Staggered Article Feed */}
        <div className="flex flex-col space-y-32">
          {/* Article 1: Large Left Image */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start group">
            <div className="md:col-span-7 aspect-square relative bg-neutral-200 overflow-hidden border border-black/5">
              <ArticleImage id={ARTICLES[0].id} title={ARTICLES[0].title} />
            </div>
            <div className="md:col-span-5 pt-4">
              <ArticleMeta article={ARTICLES[0]} />
            </div>
          </div>

          {/* Article 2: Small Right Image */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center group">
            <div className="md:col-start-7 md:col-span-3 text-right order-2 md:order-1">
               <ArticleMeta article={ARTICLES[1]} align="right" />
            </div>
            <div className="md:col-span-3 aspect-[3/4] relative bg-neutral-200 overflow-hidden border border-black/5 order-1 md:order-2">
              <ArticleImage id={ARTICLES[1].id} title={ARTICLES[1].title} />
            </div>
          </div>

          {/* Article 3: Small Left Image */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center group">
             <div className="md:col-start-3 md:col-span-3 aspect-[3/4] relative bg-neutral-200 overflow-hidden border border-black/5">
              <ArticleImage id={ARTICLES[2].id} title={ARTICLES[2].title} />
            </div>
            <div className="md:col-span-4 pt-4">
               <ArticleMeta article={ARTICLES[2]} />
            </div>
          </div>

          {/* Article 4: Full-Featured Image */}
          <div className="relative w-full group">
            <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-10">
              <div className="md:col-span-4 relative z-10">
                <ArticleMeta article={ARTICLES[3]} />
              </div>
              <div className="md:col-span-8 relative aspect-[4/5] bg-neutral-200 overflow-hidden border border-black/5">
                <ArticleImage id={ARTICLES[3].id} title={ARTICLES[3].title} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Bar */}
        <div className="mt-40 border-y border-black py-3 flex justify-center items-center group cursor-pointer hover:bg-black hover:text-white transition-all duration-300">
          <span className="font-editorial font-black text-[10px] tracking-[0.4em] uppercase">
            MORE ARTICLES
          </span>
        </div>
      </div>
    </section>
  );
}

function ArticleImage({ id, title }: { id: string, title: string }) {
  const img = PlaceHolderImages.find(p => p.id === id);
  return (
    <Image
      src={img?.imageUrl || ""}
      alt={title}
      fill
      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
      data-ai-hint={img?.imageHint}
    />
  );
}

function ArticleMeta({ article, align = "left" }: { article: any, align?: "left" | "right" }) {
  return (
    <div className={cn("flex flex-col space-y-6", align === "right" ? "items-end text-right" : "items-start text-left")}>
      <h3 className="text-xl md:text-2xl font-bold font-editorial leading-[1.1] uppercase tracking-tight max-w-[400px]">
        {article.title}
      </h3>
      
      <div className={cn("flex flex-wrap gap-x-4 gap-y-1 max-w-[350px]", align === "right" && "justify-end")}>
        {article.categories.map((cat: string, idx: number) => (
          <span 
            key={idx} 
            className="text-[9px] font-editorial font-black tracking-[0.1em] text-black uppercase opacity-60"
          >
            {cat}
          </span>
        ))}
      </div>

      <button className="bg-black text-white px-5 py-1.5 rounded-full font-editorial text-[9px] font-black tracking-widest uppercase hover:bg-primary hover:text-black transition-colors">
        Read
      </button>
    </div>
  );
}
