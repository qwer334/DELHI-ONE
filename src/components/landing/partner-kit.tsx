"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Handshake, Zap, Users, Tag, Award, Star } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function PartnerKit() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center space-x-3">
          <Handshake className="h-8 w-8 text-primary" />
          <div>
            <CardTitle className="font-headline text-2xl">Society Partnerships</CardTitle>
            <CardDescription>Our partnership program is free. See the benefits!</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col items-center justify-center space-y-6">
        <div 
          className="w-48 h-48 perspective-1000 cursor-pointer" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close benefits card' : 'Reveal partnership benefits'}
        >
          <div className={cn("relative w-full h-full preserve-3d transition-transform duration-700", isOpen && "rotate-y-180")}>
            {/* Front of card */}
            <div className="absolute w-full h-full backface-hidden flex items-center justify-center flex-col bg-secondary rounded-lg border-2 border-primary/50 shadow-lg text-center p-4">
                <Users className="w-16 h-16 text-primary" />
                <p className="mt-2 font-semibold text-primary-foreground">Are you a Debate Society?</p>
            </div>
            {/* Back of card (content) */}
            <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-secondary rounded-lg border-2 border-primary/50 shadow-lg p-4 flex flex-col items-center justify-center text-center">
              <h4 className="font-bold font-headline text-lg">Partnership Perks</h4>
              <div className="mt-2 text-muted-foreground space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Tag className="h-5 w-5 text-primary" />
                  <span><span className='font-bold'>₹1500</span> reg. for first 3 teams</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-primary" />
                  <span>Free goodies for your teams</span>
                </div>
                 <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  <span>Official DDL Pass Membership</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? 'Hide Benefits' : 'View Benefits'}
            </Button>
            <Button variant="outline" asChild>
                <a href="#">Apply as Partner</a>
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Add custom utilities to a separate css file if needed, but for now, we can use a style tag for simplicity.
// In a real app, this would be in globals.css.
const styles = `
.perspective-1000 { perspective: 1000px; }
.preserve-3d { transform-style: preserve-3d; }
.rotate-y-180 { transform: rotateY(180deg); }
.backface-hidden { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
`;

if (typeof window !== 'undefined') {
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);
}
