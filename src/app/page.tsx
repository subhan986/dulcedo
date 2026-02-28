
"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import TalentCategories from "@/components/sections/TalentCategories";
import FeaturedProfiles from "@/components/sections/FeaturedProfiles";
import CastingSection from "@/components/sections/CastingSection";
import ArticlesSection from "@/components/sections/ArticlesSection";
import Footer from "@/components/layout/Footer";
import LoadingScreen from "@/components/layout/LoadingScreen";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <LoadingScreen onFinished={() => setIsLoading(false)} />}
      
      <div 
        className={cn(
          "min-h-screen flex flex-col bg-background transition-opacity duration-1000",
          isLoading ? "opacity-0 h-screen overflow-hidden" : "opacity-100"
        )}
      >
        <Navbar />
        
        <main className="flex-grow">
          <Hero />
          
          <ScrollReveal>
            <TalentCategories />
          </ScrollReveal>
          
          <ScrollReveal delay={100}>
            <FeaturedProfiles />
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
            <CastingSection />
          </ScrollReveal>
          
          <ScrollReveal delay={100}>
            <ArticlesSection />
          </ScrollReveal>
        </main>
        
        <Footer />
        <Toaster />
      </div>
    </>
  );
}
