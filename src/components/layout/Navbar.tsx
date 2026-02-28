
"use client";

import Link from "next/link";
import { Search, Plus } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="absolute top-0 z-50 w-full bg-transparent">
      <div className="container mx-auto flex h-32 items-center justify-between px-6">
        {/* Left Navigation */}
        <div className="flex items-center space-x-10">
          <Link href="#" className="font-editorial text-[11px] tracking-[0.25em] text-white/90 hover:text-primary transition-colors">
            TALENTS
          </Link>
          <Link href="#" className="font-editorial text-[11px] tracking-[0.25em] text-white/90 hover:text-primary transition-colors">
            MODELS
          </Link>
          <Link href="#" className="font-editorial text-[11px] tracking-[0.25em] text-white/90 hover:text-primary transition-colors">
            AGENCY
          </Link>
          <Link href="#" className="font-editorial text-[11px] tracking-[0.25em] text-white/90 hover:text-primary transition-colors">
            BLOG
          </Link>
          <button className="text-white/60 hover:text-primary transition-colors">
            <Search className="h-4 w-4" />
          </button>
        </div>

        {/* Center Logo */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
          <span className="text-3xl font-normal tracking-[0.4em] text-primary font-script gold-gradient">DULCEDO</span>
        </Link>

        {/* Right Navigation */}
        <div className="flex items-center space-x-10">
          <Link href="#" className="font-editorial text-[11px] tracking-[0.25em] text-white/90 hover:text-primary transition-colors">
            CONTACT
          </Link>
          <div className="flex items-center space-x-2 font-editorial text-[11px] tracking-[0.25em] text-white/90 hover:text-primary cursor-pointer transition-colors">
            <span>MY CAST (0)</span>
            <Plus className="h-3 w-3" />
          </div>
        </div>
      </div>
    </nav>
  );
}
