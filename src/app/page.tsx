
"use client";

import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import TalentCategories from "@/components/sections/TalentCategories";
import FeaturedProfiles from "@/components/sections/FeaturedProfiles";
import CastingSection from "@/components/sections/CastingSection";
import ArticlesSection from "@/components/sections/ArticlesSection";
import Footer from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/toaster";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <TalentCategories />
        <FeaturedProfiles />
        <CastingSection />
        <ArticlesSection />
      </main>
      
      <Footer />
      <Toaster />
    </div>
  );
}
