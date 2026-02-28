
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
      marginClass: "md:mt-24 lg:mt-32"
    },
    {
      number: "Three",
      title: "CAST THE TALENT",
      description: "Get looped in with the team of the talent you selected and start shaping the collaboration together.",
      marginClass: "md:mt-48 lg:mt-64"
    }
  ];

  return (
    <section className="bg-background py-32 px-6">
      <div className="container mx-auto max-w-[1600px]">
        {/* Main Header */}
        <div className="flex flex-col items-center text-center mb-24">
          <h2 className="font-editorial font-black text-[10vw] md:text-[8vw] lg:text-[7vw] leading-[0.85] tracking-tighter uppercase text-black mb-8">
            CAST YOUR<br />PROFILES
          </h2>
          <p className="font-editorial text-[10px] md:text-[11px] font-black leading-relaxed max-w-[380px] text-black uppercase mb-10">
            Use our casting tool to build your dream cast. Browse talent profiles to create a lineup that reflects your campaign's voice, values, and vision.
          </p>
          <button className="bg-black text-white hover:bg-black/80 rounded-full px-6 py-2.5 font-editorial text-[10px] font-black tracking-tight transition-all uppercase mb-20">
            Go to My Cast
          </button>
        </div>

        {/* Staggered Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 items-start mb-48">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className={cn(
                "bg-white p-10 md:p-12 aspect-square flex flex-col justify-between shadow-[0_4px_30px_rgba(0,0,0,0.02)] border border-black/5 w-full",
                step.marginClass
              )}
            >
              <div className="relative">
                <span className="font-script text-[32px] md:text-[40px] block mb-[-0.3em] leading-none text-black select-none z-10 relative">
                  {step.number}
                </span>
                <h3 className="font-editorial font-black text-[24px] md:text-[28px] lg:text-[36px] leading-[0.85] tracking-[-0.04em] whitespace-pre-line text-black relative z-0">
                  {step.title}
                </h3>
              </div>
              
              <p className="font-editorial text-[10px] md:text-[11px] font-black leading-relaxed max-w-[260px] text-black uppercase">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full max-w-[600px] mx-auto h-[1px] bg-black/10 mb-32" />

        {/* Get In Touch Section */}
        <div className="flex flex-col items-center text-center mb-32">
          {/* Circular Icon */}
          <div className="relative w-20 h-20 mb-10 flex items-center justify-center opacity-70">
            <svg viewBox="0 0 100 100" className="w-full h-full text-black">
              <ellipse cx="50" cy="50" rx="18" ry="32" fill="none" stroke="currentColor" strokeWidth="1.2" transform="rotate(15 50 50)" />
              <ellipse cx="50" cy="50" rx="18" ry="32" fill="none" stroke="currentColor" strokeWidth="1.2" transform="rotate(-15 50 50)" />
            </svg>
          </div>

          <h3 className="font-editorial font-black text-[14px] md:text-[16px] tracking-[0.2em] text-black uppercase mb-6">
            GET IN TOUCH
          </h3>
          <p className="font-editorial text-[10px] md:text-[11px] font-black leading-relaxed max-w-[340px] text-black uppercase mb-8">
            Looking to connect? Help us direct your inquiry by answering a few quick questions to get started.
          </p>
          <button className="bg-black text-white hover:bg-black/80 rounded-full px-8 py-2.5 font-editorial text-[10px] font-black tracking-tight transition-all uppercase">
            Contact us
          </button>
        </div>

        {/* Bottom Divider */}
        <div className="w-full max-w-[600px] mx-auto h-[1px] bg-black/10" />
      </div>
    </section>
  );
}
