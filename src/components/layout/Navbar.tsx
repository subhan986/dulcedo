
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;
      
      // Always show at the very top
      if (currentScrollY < 100) {
        setIsVisible(true);
        setIsAtTop(true);
      } else {
        setIsAtTop(false);
        // If scrolling down, hide. If scrolling up, show.
        if (currentScrollY > lastScrollY) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);

  return (
    <nav 
      className={cn(
        "fixed top-0 z-[60] w-full transition-all duration-500 ease-in-out border-b border-transparent",
        isVisible ? "translate-y-0" : "-translate-y-full",
        !isAtTop ? "bg-background/95 backdrop-blur-md border-black/5 shadow-sm" : "bg-transparent"
      )}
    >
      <div className="w-full flex h-20 md:h-24 items-center justify-between px-6 md:px-10 lg:px-16">
        {/* Left Navigation */}
        <div className="flex items-center space-x-6 md:space-x-10">
          <Link href="#" className="font-editorial text-[11px] font-black tracking-[0.1em] text-black hover:text-primary transition-colors uppercase">
            Talents
          </Link>
          <Link href="#" className="font-editorial text-[11px] font-black tracking-[0.1em] text-black hover:text-primary transition-colors uppercase">
            Models
          </Link>
          <Link href="#" className="font-editorial text-[11px] font-black tracking-[0.1em] text-black hover:text-primary transition-colors uppercase">
            Agency
          </Link>
          <Link href="#" className="font-editorial text-[11px] font-black tracking-[0.1em] text-black hover:text-primary transition-colors uppercase">
            Blog
          </Link>
          <button className="text-black/40 hover:text-black transition-colors pl-2">
            <Search className="h-4 w-4" />
          </button>
        </div>

        {/* Center Logo */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <span className="text-2xl md:text-3xl font-light tracking-tight text-black font-serif uppercase">
            DULCEDO
          </span>
        </Link>

        {/* Right Navigation */}
        <div className="flex items-center space-x-6 md:space-x-10">
          <Link href="#" className="font-editorial text-[11px] font-black tracking-[0.1em] text-black hover:text-primary transition-colors uppercase">
            Contact
          </Link>
          <div className="flex items-center space-x-2 font-editorial text-[11px] font-black tracking-[0.1em] text-black hover:text-primary cursor-pointer transition-colors uppercase">
            <span>My Cast (0)</span>
            <Plus className="h-3 w-3" />
          </div>
        </div>
      </div>
    </nav>
  );
}
