"use client";

import { useState, useEffect } from 'react';
import { Trophy } from 'lucide-react';

const TARGET_PRIZE_POOL = 500000;

export default function PrizePool() {
  const [prize, setPrize] = useState(0);

  useEffect(() => {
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
      <Trophy className="h-16 w-16 mx-auto text-primary" />
      <h2 className="font-headline text-4xl md:text-5xl font-bold mt-4">Prize Pool</h2>
      <div className="mt-4 font-headline text-6xl md:text-8xl font-extrabold text-primary tracking-tighter">
        ₹{prize.toLocaleString('en-IN')}
      </div>
      <p className="text-lg text-muted-foreground mt-2">Total prizes and goodies to be won!</p>
    </section>
  );
}
