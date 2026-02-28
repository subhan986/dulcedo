"use client";

import { Button } from "@/components/ui/button";

export default function CastingSection() {
  const cards = [
    { title: "CHOOSE YOUR...", subtitle: "DIVISION", description: "Select from our specialized talent pools across various industries." },
    { title: "SEND A REQUEST", subtitle: "BOOKING", description: "Direct communication with our agents for your specific project needs." },
    { title: "CAST THE TALENT", subtitle: "CASTING", description: "Professional casting services for high-end productions." },
  ];

  return (
    <section className="bg-background py-24 border-t border-black/5">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-black font-editorial tracking-tighter mb-6 uppercase">
          Cast Your Profiles
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto mb-10 text-base leading-relaxed">
          We bridge the gap between world-class talent and premier brands, ensuring every production is elevated by the right voice.
        </p>
        <Button className="bg-black text-white hover:bg-primary hover:text-black rounded-none px-10 h-12 font-editorial text-xs tracking-widest mb-20">
          EXPLORE NOW
        </Button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <div key={i} className="text-left border border-black/10 p-10 hover:border-primary transition-colors group">
              <span className="text-[10px] font-editorial tracking-[0.3em] text-muted-foreground mb-4 block">0{i + 1} / OPTIONS</span>
              <h3 className="text-2xl font-black font-editorial mb-2 leading-tight">
                {card.title} <br /> <span className="text-primary">{card.subtitle}</span>
              </h3>
              <div className="w-10 h-[1px] bg-black group-hover:w-full transition-all duration-500 my-5" />
              <p className="text-sm text-muted-foreground leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
