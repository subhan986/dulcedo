
"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import Testimonials from "@/components/sections/Testimonials";
import LeadCapture from "@/components/sections/LeadCapture";
import AIContentTool from "@/components/sections/AIContentTool";
import Footer from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/toaster";

export default function Home() {
  const [heroContent, setHeroContent] = useState({
    headline: "Launch Your Ideas into Orbit Fast",
    copy: "The ultimate foundation for modern startups. Build, scale, and grow your digital presence with professional ease and AI-powered insights."
  });

  const handleAIUpdate = (headline: string, copy: string) => {
    setHeroContent({ headline, copy });
    // Smooth scroll to top to see changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero 
          headline={heroContent.headline} 
          copy={heroContent.copy} 
        />
        
        <Features />
        
        <Testimonials />
        
        <AIContentTool onSuggest={handleAIUpdate} />
        
        <LeadCapture />
      </main>
      
      <Footer />
      
      <Toaster />
    </div>
  );
}
