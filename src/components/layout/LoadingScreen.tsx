
"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface LoadingScreenProps {
  onFinished?: () => void;
}

export default function LoadingScreen({ onFinished }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(() => onFinished?.(), 800);
          }, 500);
          return 100;
        }
        // Increment progress by a random amount for a natural feel
        const increment = Math.floor(Math.random() * 8) + 2;
        return Math.min(prev + increment, 100);
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onFinished]);

  return (
    <div 
      className={cn(
        "fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center transition-opacity duration-1000 ease-in-out",
        isExiting ? "opacity-0 pointer-events-none" : "opacity-100"
      )}
    >
      {/* Brand Top */}
      <div className="mb-24">
        <span className="text-primary font-editorial text-[12px] md:text-[14px] font-black tracking-[0.5em] uppercase select-none">
          DULCEDO
        </span>
      </div>

      {/* Rotating Logo Central */}
      <div className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-full h-full text-primary">
          <ellipse 
            cx="50" 
            cy="50" 
            rx="18" 
            ry="36" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="0.6" 
            className="animate-slow-spin"
            style={{ animationDuration: '3s' }}
          />
          <ellipse 
            cx="50" 
            cy="50" 
            rx="18" 
            ry="36" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="0.6" 
            className="animate-slow-spin-reverse"
            style={{ animationDuration: '4s' }}
          />
        </svg>
      </div>

      {/* Progress Bottom */}
      <div className="mt-24">
        <span className="text-primary font-editorial text-[14px] md:text-[16px] font-black tracking-[0.3em] tabular-nums select-none">
          {progress}%
        </span>
      </div>
    </div>
  );
}
