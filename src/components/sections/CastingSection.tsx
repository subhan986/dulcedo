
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
      marginClass: "md:mt-32 lg:mt-48"
    },
    {
      number: "Three",
      title: "CAST THE TALENT",
      description: "Get looped in with the team of the talent you selected and start shaping the collaboration together.",
      marginClass: "md:mt-64 lg:mt-96"
    }
  ];

  return (
    <section className="bg-background py-40 px-6">
      <div className="container mx-auto max-w-[1600px]">
        {/* Main Header */}
        <div className="flex flex-col items-center text-center mb-40">
          <h2 className="font-editorial font-black text-[14vw] md:text-[12vw] lg:text-[10vw] leading-[0.8] tracking-tighter uppercase text-black mb-16">
            CAST YOUR<br />PROFILES
          </h2>
          <p className="font-editorial text-[13px] md:text-[15px] font-black leading-relaxed max-w-[500px] text-black uppercase mb-16">
            Use our casting tool to build your dream cast. Browse talent profiles to create a lineup that reflects your campaign's voice, values, and vision.
          </p>
          <button className="bg-black text-white hover:bg-black/90 rounded-full px-12 py-4 font-editorial text-[13px] font-black tracking-tight transition-all uppercase mb-32">
            Go to My Cast
          </button>
        </div>

        {/* Staggered Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 items-start mb-80">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className={cn(
                "bg-white p-14 md:p-16 aspect-square flex flex-col justify-between shadow-[0_4px_40px_rgba(0,0,0,0.015)] border border-black/5 w-full",
                step.marginClass
              )}
            >
              <div className="relative">
                <span className="font-script text-[60px] md:text-[80px] lg:text-[90px] block mb-[-0.4em] leading-none text-black select-none z-10 relative">
                  {step.number}
                </span>
                <h3 className="font-editorial font-black text-[40px] md:text-[50px] lg:text-[64px] leading-[0.8] tracking-[-0.04em] whitespace-pre-line text-black relative z-0">
                  {step.title}
                </h3>
              </div>
              
              <p className="font-editorial text-[13px] md:text-[15px] font-black leading-relaxed max-w-[320px] text-black uppercase">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Divider Above Get In Touch */}
        <div className="w-full max-w-[1000px] mx-auto h-[1px] bg-black/10 mb-32" />

        {/* Get In Touch Section */}
        <div className="flex flex-col items-center text-center py-20 mb-32">
          {/* Circular Icon - Refined to match image */}
          <div className="relative w-24 h-24 mb-14 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full text-black">
              <ellipse cx="50" cy="50" rx="22" ry="38" fill="none" stroke="currentColor" strokeWidth="1.2" transform="rotate(15 50 50)" />
              <ellipse cx="50" cy="50" rx="22" ry="38" fill="none" stroke="currentColor" strokeWidth="1.2" transform="rotate(-15 50 50)" />
            </svg>
          </div>

          <h3 className="font-editorial font-bold text-[14px] md:text-[16px] tracking-[0.2em] text-black uppercase mb-8">
            GET IN TOUCH
          </h3>
          
          <div className="max-w-[500px] mb-12">
            <p className="font-body text-[14px] md:text-[16px] leading-relaxed text-black/80 font-medium">
              Looking to connect? Help us direct your inquiry by answering a few quick questions to get started.
            </p>
          </div>

          <button className="bg-black text-white hover:bg-black/90 rounded-full px-10 py-3.5 font-editorial text-[13px] font-black tracking-tight transition-all">
            Contact us
          </button>
        </div>

        {/* Bottom Divider */}
        <div className="w-full max-w-[1000px] mx-auto h-[1px] bg-black/10" />
      </div>
    </section>
  );
}
