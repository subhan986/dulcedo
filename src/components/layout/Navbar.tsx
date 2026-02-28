
"use client";

import Link from "next/link";
import { Search, Plus } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="absolute top-0 z-50 w-full bg-transparent">
      <div className="container mx-auto flex h-24 md:h-32 items-center justify-between pl-6 lg:pl-10 pr-4 lg:pr-6">
        {/* Left Navigation */}
        <div className="flex items-center space-x-6 md:space-x-10">
          <Link href="#" className="font-body text-[13px] md:text-[14px] tracking-wide text-primary/90 hover:text-white transition-colors">
            Talents
          </Link>
          <Link href="#" className="font-body text-[13px] md:text-[14px] tracking-wide text-primary/90 hover:text-white transition-colors">
            Models
          </Link>
          <Link href="#" className="font-body text-[13px] md:text-[14px] tracking-wide text-primary/90 hover:text-white transition-colors">
            Agency
          </Link>
          <Link href="#" className="font-body text-[13px] md:text-[14px] tracking-wide text-primary/90 hover:text-white transition-colors">
            Blog
          </Link>
          <button className="text-primary/70 hover:text-white transition-colors pl-2">
            <Search className="h-4 w-4" />
          </button>
        </div>

        {/* Center Logo */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <span className="text-2xl md:text-3xl font-light tracking-tight text-primary font-serif uppercase">
            DULCEDO
          </span>
        </Link>

        {/* Right Navigation */}
        <div className="flex items-center space-x-6 md:space-x-10">
          <Link href="#" className="font-body text-[13px] md:text-[14px] tracking-wide text-primary/90 hover:text-white transition-colors">
            Contact
          </Link>
          <div className="flex items-center space-x-2 font-body text-[13px] md:text-[14px] tracking-wide text-primary/90 hover:text-white cursor-pointer transition-colors">
            <span>My Cast (0)</span>
            <Plus className="h-3 w-3" />
          </div>
        </div>
      </div>
    </nav>
  );
}
