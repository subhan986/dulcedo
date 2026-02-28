
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";

export default function ArticlesSection() {
  const articles = [
    { id: "article-1", title: "LULULEMON PARTNERS WITH DULCEDO TALENT", date: "JANUARY 24, 2024", type: "COLLABORATION" },
    { id: "article-2", title: "THE FUTURE OF DIGITAL INFLUENCE", date: "FEBRUARY 12, 2024", type: "INSIGHTS" },
    { id: "article-3", title: "ATHLETES SHAPING MODERN CULTURE", date: "MARCH 05, 2024", type: "TRENDS" },
  ];

  return (
    <section className="bg-muted/30 py-24">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-center mb-16 gap-4">
          <div className="h-[1px] bg-black/10 flex-grow" />
          <h2 className="text-4xl md:text-6xl text-center whitespace-nowrap">
            <span className="font-script lowercase">Latest</span> <span className="font-editorial font-black">ARTICLES</span>
          </h2>
          <div className="h-[1px] bg-black/10 flex-grow" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            {articles.map((article, i) => {
              const img = PlaceHolderImages.find(p => p.id === article.id);
              return (
                <div key={i} className="flex gap-8 group cursor-pointer">
                  <div className="w-48 h-48 relative shrink-0 overflow-hidden">
                    <Image
                      src={img?.imageUrl || ""}
                      alt={article.title}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className="text-xs font-editorial tracking-widest text-primary mb-2">{article.type}</span>
                    <h3 className="text-xl font-black font-editorial leading-tight mb-4 group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <span className="text-xs font-editorial text-muted-foreground">{article.date}</span>
                    <Button variant="link" className="p-0 h-auto text-black font-editorial text-xs tracking-widest mt-4 w-fit hover:text-primary">
                      READ MORE →
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="relative h-[600px] group overflow-hidden border border-black/10">
             <Image
                src={PlaceHolderImages.find(p => p.id === "article-1")?.imageUrl || ""}
                alt="Main Feature"
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-black/40 p-12 flex flex-col justify-end">
                <h2 className="text-white text-4xl md:text-6xl font-black font-editorial leading-none mb-6">
                  NEW YORK FASHION WEEK: <br /> <span className="gold-gradient">THE TAKEOVER</span>
                </h2>
                <Button className="bg-white text-black rounded-none px-8 font-editorial tracking-widest w-fit hover:bg-primary transition-colors">
                  VIEW STORY
                </Button>
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}
