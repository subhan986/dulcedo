
"use client";

import Link from "next/link";
import { Search, Plus } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="absolute top-0 z-50 w-full bg-transparent">
      <div className="w-full flex h-24 md:h-32 items-center justify-between px-6 md:px-10 lg:px-16">
        {/* Left Navigation */}
        <div className="flex items-center space-x-8 md:space-x-12">
          <Link href="#" className="font-body text-[16px] md:text-[18px] tracking-wide text-primary/90 hover:text-white transition-colors">
            Talents
          </Link>
          <Link href="#" className="font-body text-[16px] md:text-[18px] tracking-wide text-primary/90 hover:text-white transition-colors">
            Models
          </Link>
          <Link href="#" className="font-body text-[16px] md:text-[18px] tracking-wide text-primary/90 hover:text-white transition-colors">
            Agency
          </Link>
          <Link href="#" className="font-body text-[16px] md:text-[18px] tracking-wide text-primary/90 hover:text-white transition-colors">
            Blog
          </Link>
          <button className="text-primary/70 hover:text-white transition-colors pl-2">
            <Search className="h-5 w-5" />
          </button>
        </div>

        {/* Center Logo */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <span className="text-3xl md:text-4xl font-light tracking-tight text-primary font-serif uppercase">
            DULCEDO
          </span>
        </Link>

        {/* Right Navigation */}
        <div className="flex items-center space-x-8 md:space-x-12">
          <Link href="#" className="font-body text-[15px] md:text-[17px] tracking-wide text-primary/90 hover:text-white transition-colors">
            Contact
          </Link>
          <div className="flex items-center space-x-2 font-body text-[15px] md:text-[17px] tracking-wide text-primary/90 hover:text-white cursor-pointer transition-colors">
            <span>My Cast (0)</span>
            <Plus className="h-4 w-4" />
          </div>
        </div>
      </div>
    </nav>
  );
}
