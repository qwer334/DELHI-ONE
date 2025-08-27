
"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Calendar, PartyPopper, Zap } from 'lucide-react';
import ScheduleDialog from '@/components/landing/schedule-dialog';


export default function HeroSection() {
  return (
    <section className="relative h-[60vh] min-h-[500px] w-full flex items-center justify-center text-center text-white overflow-hidden">
      <Image
        src="https://picsum.photos/1920/1080"
        alt="Delhi cityscape at night"
        data-ai-hint="Delhi cityscape"
        fill
        className="object-cover -z-10"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent -z-10" />
      <div className="absolute inset-0 bg-black/40 -z-10" />
      
      <div className="container mx-auto px-4 z-10 animate-fade-in-up">
        <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tight text-shadow-lg">
          Delhi Debate League
          <span className="block text-primary text-6xl md:text-8xl mt-2">2025 Season 1</span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-foreground/90">
          Where voices clash, ideas ignite, and champions are forged. Witness the pinnacle of collegiate debating.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" className="font-bold" asChild>
            <a href="https://s4ftsb1h.forms.app/delhi-debate-league-one" target="_blank" rel="noopener noreferrer">Register Now</a>
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" variant="outline" className="font-bold bg-background/30 backdrop-blur-sm">
                View Schedule
              </Button>
            </DialogTrigger>
            <ScheduleDialog />
          </Dialog>
        </div>
      </div>
    </section>
  );
}
