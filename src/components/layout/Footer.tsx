
"use client";

import Link from "next/link";

export default function Footer() {
  const links = {
    AGENCY: ["MODELS", "INFLUENCERS", "ATHLETES", "ENTERTAINERS", "GAMERS"],
    COMPANY: ["ABOUT US", "CAREERS", "NEWSROOM", "PRESS KIT"],
    SERVICES: ["CASTING", "CREATIVE DIRECTION", "BRAND STRATEGY", "PRODUCTION"],
    SUPPORT: ["CONTACT", "PRIVACY POLICY", "TERMS", "FAQ"]
  };

  return (
    <footer className="bg-black text-white py-24 px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="mb-24">
           <h2 className="text-[12vw] font-black font-editorial leading-none tracking-tighter gold-gradient opacity-80">
            DULCEDO
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-24">
          {Object.entries(links).map(([title, items]) => (
            <div key={title} className="space-y-6">
              <h4 className="font-editorial text-xs tracking-[0.3em] text-primary">{title}</h4>
              <ul className="space-y-4">
                {items.map((link) => (
                  <li key={link}>
                    <Link href="#" className="font-editorial text-xs tracking-widest text-white/60 hover:text-white transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          
          <div className="col-span-2 flex flex-col items-center justify-center relative">
            <div className="w-32 h-32 border border-primary/30 rounded-full flex items-center justify-center group cursor-pointer hover:border-primary transition-all duration-500">
               <div className="w-16 h-16 border border-primary/20 rounded-full group-hover:scale-150 transition-transform duration-700" />
            </div>
            <span className="mt-8 font-editorial text-[10px] tracking-[0.5em] text-white/40">EST. 2008</span>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="font-editorial text-[10px] tracking-widest text-white/40 uppercase">
            © {new Date().getFullYear()} DULCEDO MANAGEMENT INC. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            {["INSTAGRAM", "LINKEDIN", "TWITTER", "TIKTOK"].map(social => (
              <Link key={social} href="#" className="font-editorial text-[10px] tracking-[0.3em] text-white/40 hover:text-primary transition-colors">
                {social}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
