
"use client";

import { cn } from "@/lib/utils";

export default function CastingSection() {
  const steps = [
    {
      number: "One",
      title: "CHOOSE YOUR\nPROFILES",
      description: "Browse our curated talent roster and handpick the right profiles for your campaign.",
      marginClass: "md:mt-0"
    },
    {
      number: "Two",
      title: "SEND A REQUEST",
      description: "Submit your cast and share a few details, and our team will review and tailor next steps.",
      marginClass: "md:mt-32"
    },
    {
      number: "Three",
      title: "CAST THE TALENT",
      description: "Get looped in with the team of the talent you selected and start shaping the collaboration together.",
      marginClass: "md:mt-64"
    }
  ];

  return (
    <section className="bg-background py-32 px-6">
      <div className="container mx-auto max-w-[1400px]">
        {/* Top Centered Button */}
        <div className="flex justify-center mb-24">
          <button className="bg-black text-white hover:bg-black/80 rounded-full px-6 py-2.5 font-editorial text-[10px] font-black tracking-tight transition-all uppercase">
            Go to My Cast
          </button>
        </div>

        {/* Staggered Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 items-start">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className={cn(
                "bg-white p-10 md:p-12 aspect-[1/1.1] flex flex-col justify-between shadow-[0_4px_30px_rgba(0,0,0,0.02)] border border-black/5",
                step.marginClass
              )}
            >
              <div className="relative">
                <span className="font-script text-[44px] md:text-[52px] block mb-[-0.2em] leading-none text-black select-none">
                  {step.number}
                </span>
                <h3 className="font-editorial font-black text-[24px] md:text-[28px] lg:text-[32px] leading-[0.9] tracking-[-0.04em] whitespace-pre-line text-black">
                  {step.title}
                </h3>
              </div>
              
              <p className="font-editorial text-[10px] md:text-[11px] font-black leading-relaxed max-w-[240px] text-black uppercase">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
