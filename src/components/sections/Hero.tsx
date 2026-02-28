
"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  headline: string;
  copy: string;
}

export default function Hero({ headline, copy }: HeroProps) {
  const heroImg = PlaceHolderImages.find((img) => img.id === "hero-bg");

  return (
    <section className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center text-center lg:flex-row lg:text-left">
          <div className="lg:w-1/2 space-y-8 animate-in">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl font-headline leading-tight text-foreground">
              {headline || "Launch Your Ideas into Orbit Fast"}
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl max-w-2xl mx-auto lg:mx-0">
              {copy || "The ultimate foundation for modern startups. Build, scale, and grow your digital presence with professional ease and AI-powered insights."}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Button size="lg" className="h-12 px-8 bg-secondary hover:bg-secondary/90 text-white rounded-full group">
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 rounded-full">
                Live Demo
              </Button>
            </div>
          </div>
          <div className="lg:w-1/2 mt-12 lg:mt-0 relative flex justify-center lg:justify-end animate-in">
            <div className="relative w-full max-w-xl aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-white/50">
              <Image
                src={heroImg?.imageUrl || "https://picsum.photos/seed/hero/800/600"}
                alt="LaunchPad Hero"
                fill
                className="object-cover"
                data-ai-hint={heroImg?.imageHint}
              />
            </div>
            {/* Decorative circles */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
