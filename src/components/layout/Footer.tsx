
"use client";

import Link from "next/link";

export default function Footer() {
  const linkSections = [
    {
      title: "MODELS",
      links: ["Montreal", "Toronto"]
    },
    {
      title: "TALENTS",
      links: ["Influencers", "Athletes", "Entertainers", "Gamers"]
    },
    {
      title: "BLOG",
      links: [
        "All Articles",
        "Announcement & Milestones",
        "Press, Media & Awards",
        "Campaigns & Partnerships",
        "Events & Activations",
        "Industry Trends & Insights",
        "Talent Spotlights",
        "Case Studies",
        "Behind the Scenes",
        "Influence",
        "Gaming",
        "Athletes",
        "Entertainment",
        "Modeling"
      ]
    },
    {
      title: "AGENCY",
      links: ["Manifesto", "History", "What We Do", "Team", "Careers"]
    },
    {
      title: "CONTACT",
      links: ["My Cast", "Contact an Agent", "Apply as a Model", "Apply as Talent", "General Inquiries"]
    },
    {
      title: "LEGAL",
      links: ["Privacy Policy"]
    }
  ];

  const locations = [
    {
      city: "LOS ANGELES",
      address: ["8605 Santa Monica Blvd,", "Los Angeles, CA,", "USA"]
    },
    {
      city: "TORONTO",
      address: ["101 Richmond St E, Toronto,", "M5C 1N9, ON,", "Canada", "+1 (647) 352-5272"]
    },
    {
      city: "MONTREAL",
      address: ["438 McGill Street, suite 200,", "H2Y 2G1, QC,", "Canada", "+1 (514) 312-5272"]
    }
  ];

  return (
    <footer className="bg-black text-white pt-20 pb-10 px-6 md:px-12">
      <div className="container mx-auto max-w-[1600px]">
        {/* Large Branded Header */}
        <div className="mb-20 text-center">
          <h2 className="text-[18vw] font-serif font-light leading-none tracking-tighter text-primary select-none uppercase">
            DULCEDO
          </h2>
        </div>

        {/* Link Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-12 mb-20">
          {linkSections.map((section) => (
            <div key={section.title} className="space-y-6">
              <h4 className="font-editorial text-[10px] font-black tracking-[0.2em] text-primary uppercase">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <Link 
                      href="#" 
                      className="font-body text-[13px] text-white/70 hover:text-primary transition-colors block"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Central Logo Symbol with Animation */}
        <div className="flex justify-center mb-12">
          <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px] lg:w-[600px] lg:h-[600px] flex items-center justify-center">
             <svg viewBox="0 0 100 100" className="w-full h-full text-primary/80">
              <ellipse 
                cx="50" 
                cy="50" 
                rx="22" 
                ry="38" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="0.8" 
                className="animate-slow-spin"
                style={{ animationDuration: '4s' }}
              />
              <ellipse 
                cx="50" 
                cy="50" 
                rx="22" 
                ry="38" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="0.8" 
                className="animate-slow-spin-reverse"
                style={{ animationDuration: '6s' }}
              />
            </svg>
          </div>
        </div>

        {/* Newsletter and Locations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-12">
          {/* Newsletter */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h4 className="font-editorial text-[10px] font-black tracking-[0.2em] text-primary uppercase">
                NEWSLETTER
              </h4>
              <p className="font-body text-[14px] text-white/50 leading-relaxed max-w-[400px]">
                Stay in the loop: sign up for our newsletter and get the latest industry news, talent highlights, campaign wins, and exclusive insights straight to your inbox.
              </p>
            </div>
            <div className="flex items-end gap-4 max-w-[450px]">
              <div className="flex-grow border-b border-white/20 pb-2">
                <input 
                  type="email" 
                  placeholder="name@email.com" 
                  className="bg-transparent border-none text-white w-full focus:outline-none font-body text-[14px]"
                />
              </div>
              <button className="text-primary font-editorial text-[11px] font-black tracking-widest uppercase pb-2 border-b border-transparent hover:border-primary transition-all">
                Subscribe
              </button>
            </div>
          </div>

          {/* Locations */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-10">
            {locations.map((loc) => (
              <div key={loc.city} className="space-y-4">
                <h4 className="font-editorial text-[10px] font-black tracking-[0.2em] text-primary uppercase">
                  {loc.city}
                </h4>
                <div className="space-y-1">
                  {loc.address.map((line, i) => (
                    <p key={i} className="font-body text-[13px] text-white/50 leading-tight">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-body text-[11px] text-white/30 uppercase tracking-widest">
            ©2026
          </p>
          <div className="flex gap-4">
            <button className="font-editorial text-[11px] font-black text-white hover:text-primary transition-colors">EN</button>
            <span className="text-white/20">|</span>
            <button className="font-editorial text-[11px] font-black text-white/30 hover:text-primary transition-colors">FR</button>
          </div>
          <p className="font-body text-[11px] text-white/30 uppercase tracking-widest">
            Website by Locomotive®
          </p>
        </div>
      </div>
    </footer>
  );
}
