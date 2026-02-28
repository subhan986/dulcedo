
'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  duration?: number;
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = 'up',
  duration = 1000,
}: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const getDirectionClasses = () => {
    switch (direction) {
      case 'up': return isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0';
      case 'down': return isVisible ? 'translate-y-0 opacity-100' : '-translate-y-12 opacity-0';
      case 'left': return isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0';
      case 'right': return isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0';
      case 'none': return isVisible ? 'opacity-100' : 'opacity-0';
      default: return isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0';
    }
  };

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all ease-out will-change-transform',
        getDirectionClasses(),
        className
      )}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
