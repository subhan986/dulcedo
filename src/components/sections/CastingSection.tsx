
"use client";

import { Button } from "@/components/ui/button";

export default function CastingSection() {
  const cards = [
    { title: "CHOOSE YOUR...", subtitle: "DIVISION", description: "Select from our specialized talent pools across various industries." },
    { title: "SEND A REQUEST", subtitle: "BOOKING", description: "Direct communication with our agents for your specific project needs." },
    { title: "CAST THE TALENT", subtitle: "CASTING", description: "Professional casting services for high-end productions." },
  ];

  return (
    <section className="bg-white py-32 border-t border-black/5">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-5xl md:text-8xl font-black font-editorial tracking-tighter mb-8">
          CAST YOUR PROFILES
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-12 text-lg">
          We bridge the gap between world-class talent and premier brands, ensuring every production is elevated by the right voice.
        </p>
        <Button className="bg-black text-white hover:bg-primary hover:text-black rounded-none px-12 h-14 font-editorial tracking-widest mb-24">
          EXPLORE NOW
        </Button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {cards.map((card, i) => (
            <div key={i} className="text-left border border-black/10 p-12 hover:border-primary transition-colors group">
              <span className="text-xs font-editorial tracking-[0.3em] text-muted-foreground mb-4 block">0{i + 1} / OPTIONS</span>
              <h3 className="text-3xl font-black font-editorial mb-2 leading-tight">
                {card.title} <br /> <span className="text-primary">{card.subtitle}</span>
              </h3>
              <div className="w-12 h-1 bg-black group-hover:w-full transition-all duration-500 my-6" />
              <p className="text-muted-foreground leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
