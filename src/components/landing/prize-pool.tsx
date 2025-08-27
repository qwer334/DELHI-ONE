"use client";

import { useState, useEffect } from 'react';
import { Trophy, Sparkles, CircleDollarSign } from 'lucide-react';

const TARGET_PRIZE_POOL = 100000;

export default function PrizePool() {
  const [prize, setPrize] = useState(0);

  useEffect(() => {
    // Ensure this runs only on the client
    if (typeof window === 'undefined') return;

    const animationDuration = 2000; // 2 seconds
    const frameDuration = 1000 / 60; // 60fps
    const totalFrames = Math.round(animationDuration / frameDuration);
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const currentPrize = Math.round(TARGET_PRIZE_POOL * progress);
      setPrize(currentPrize);

      if (frame === totalFrames) {
        clearInterval(counter);
        setPrize(TARGET_PRIZE_POOL); // Ensure it ends on the exact number
      }
    }, frameDuration);

    return () => clearInterval(counter);
  }, []);

  return (
    <section className="text-center">
      <div className="relative inline-block">
        <Trophy className="h-16 w-16 mx-auto text-primary" />
        <Sparkles className="absolute -top-2 -left-4 h-6 w-6 text-yellow-400 animate-pulse" />
        <Sparkles className="absolute -top-2 -right-4 h-6 w-6 text-yellow-400 animate-pulse delay-200" />
      </div>

      <h2 className="font-headline text-4xl md:text-5xl font-bold mt-4">TOTAL PRIZE POOL</h2>
      
      <div className="mt-4 font-headline text-6xl md:text-8xl font-extrabold text-primary tracking-tighter relative inline-flex items-center">
          <CircleDollarSign className="h-12 w-12 text-yellow-400/80 absolute -left-16 bottom-2 opacity-50" />
          ₹{prize.toLocaleString('en-IN')}
          <CircleDollarSign className="h-12 w-12 text-yellow-400/80 absolute -right-16 bottom-2 opacity-50" />
      </div>

      <p className="text-lg text-muted-foreground mt-2">Our cash prize is real cash and will be given to the winner immediately.</p>
    </section>
  );
}
