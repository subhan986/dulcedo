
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
    <footer className="bg-black text-white py-20 px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="mb-16">
           <h2 className="text-[8vw] font-black font-editorial leading-none tracking-tighter gold-gradient opacity-60">
            DULCEDO
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-10 mb-20">
          {Object.entries(links).map(([title, items]) => (
            <div key={title} className="space-y-4">
              <h4 className="font-editorial text-[10px] tracking-[0.3em] text-primary">{title}</h4>
              <ul className="space-y-3">
                {items.map((link) => (
                  <li key={link}>
                    <Link href="#" className="font-editorial text-[10px] tracking-widest text-white/50 hover:text-white transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          
          <div className="col-span-2 flex flex-col items-center justify-center relative">
            <div className="w-24 h-24 border border-primary/20 rounded-full flex items-center justify-center group cursor-pointer hover:border-primary transition-all duration-500">
               <div className="w-12 h-12 border border-primary/10 rounded-full group-hover:scale-125 transition-transform duration-700" />
            </div>
            <span className="mt-6 font-editorial text-[9px] tracking-[0.5em] text-white/30">EST. 2008</span>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-editorial text-[9px] tracking-widest text-white/30 uppercase">
            © {new Date().getFullYear()} DULCEDO MANAGEMENT INC. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-6">
            {["INSTAGRAM", "LINKEDIN", "TWITTER", "TIKTOK"].map(social => (
              <Link key={social} href="#" className="font-editorial text-[9px] tracking-[0.3em] text-white/30 hover:text-primary transition-colors">
                {social}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
