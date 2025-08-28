
"use client";

import { useState, useEffect, useRef } from 'react';
import { Trophy, Sparkles, CircleDollarSign, Award, User, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const prizes = [
    { name: 'The Crown of Delhi – Champion Team', amount: '25,000', icon: Trophy },
    { name: 'Red Fort Laureates – Runner-Up Team', amount: '15,000', icon: Award },
    { name: 'Chandni Chowk Orator – Best Male Speaker', amount: '6,000', icon: User },
    { name: 'Connaught Circus Virtuoso – Best Female Speaker', amount: '6,000', icon: User },
    { name: 'Society Excellence Award – Best Partner Society', amount: '10,000', icon: Users },
];

const TARGET_PRIZE_POOL = 100000;

export default function PrizePool() {
  const [prize, setPrize] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isInView) return;

    const animationDuration = 2000;
    const frameDuration = 1000 / 60;
    const totalFrames = Math.round(animationDuration / frameDuration);
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const currentPrize = Math.round(TARGET_PRIZE_POOL * progress);
      setPrize(currentPrize);

      if (frame === totalFrames) {
        clearInterval(counter);
        setPrize(TARGET_PRIZE_POOL);
      }
    }, frameDuration);

    return () => clearInterval(counter);
  }, [isInView]);

  return (
    <section ref={sectionRef} className="text-center">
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

      <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">Our cash prize is real cash and will be given to the winner immediately. Here's the breakdown:</p>

      <div className="mt-12 max-w-4xl mx-auto">
        <Card className="bg-card/50">
            <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    {prizes.map((p, index) => (
                        <div key={index} className="flex items-center space-x-4 text-left">
                            <p.icon className="h-8 w-8 text-primary shrink-0" />
                            <div>
                                <p className="font-semibold text-foreground">{p.name}</p>
                                <p className="font-bold text-lg text-primary">₹{p.amount}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
        <p className="text-lg text-muted-foreground mt-4 italic">...and many more surprise prizes await!</p>
      </div>

    </section>
  );
}
