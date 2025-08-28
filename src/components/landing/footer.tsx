
"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

const EVENT_DATE = new Date("2025-10-12T09:00:00");

export default function Footer() {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = EVENT_DATE.getTime() - now.getTime();

      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    // Set initial time on client mount
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = timeLeft ? [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ] : [];

  return (
    <footer className="bg-card border-t border-border/50 sticky bottom-0 z-40">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-headline font-bold text-lg hidden sm:block">Event Starts In:</span>
            {timeLeft ? timeUnits.map(unit => (
              <div key={unit.label} className="text-center">
                <div className="text-2xl font-bold font-headline text-primary">{String(unit.value).padStart(2, '0')}</div>
                <div className="text-xs text-muted-foreground">{unit.label}</div>
              </div>
            )) : (
              // Placeholder or loading state
              <div className="flex items-center gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl font-bold font-headline text-primary">00</div>
                    <div className="text-xs text-muted-foreground">...</div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground ml-4 hidden lg:block">&copy; 2025 Delhi Debate League. All Rights Reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
