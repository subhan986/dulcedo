
"use client";

import Link from "next/link";
import { Menu, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="absolute top-0 z-50 w-full bg-transparent">
      <div className="container mx-auto flex h-24 items-center justify-between px-6">
        <div className="flex items-center space-x-6">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
            <Menu className="h-6 w-6" />
          </Button>
        </div>

        <Link href="/" className="flex flex-col items-center">
          <span className="text-3xl font-bold tracking-[0.3em] text-white font-editorial">DULCEDO</span>
          <span className="text-[10px] tracking-[0.5em] text-white/60 font-editorial">MANAGEMENT</span>
        </Link>

        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black hidden md:flex font-editorial text-xs tracking-widest px-8">
            CONTACT
          </Button>
        </div>
      </div>
    </nav>
  );
}
