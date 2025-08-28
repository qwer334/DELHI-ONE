
"use client";

import { cn } from '@/lib/utils';

interface MarqueeProps {
    text: string;
    className?: string;
}

export default function Marquee({ text, className }: MarqueeProps) {
  return (
    <div className={cn("bg-primary text-primary-foreground relative flex h-8 overflow-hidden", className)}>
      <div className="animate-marquee whitespace-nowrap py-1.5">
        <span className="mx-4 text-sm font-semibold">{text}</span>
        <span className="mx-4 text-sm font-semibold">{text}</span>
        <span className="mx-4 text-sm font-semibold">{text}</span>
        <span className="mx-4 text-sm font-semibold">{text}</span>
      </div>
      <div className="absolute top-0 animate-marquee2 whitespace-nowrap py-1.5">
         <span className="mx-4 text-sm font-semibold">{text}</span>
         <span className="mx-4 text-sm font-semibold">{text}</span>
         <span className="mx-4 text-sm font-semibold">{text}</span>
         <span className="mx-4 text-sm font-semibold">{text}</span>
      </div>
    </div>
  );
}
