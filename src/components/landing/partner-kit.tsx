"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Gift, Download, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function PartnerKit() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center space-x-3">
          <Gift className="h-8 w-8 text-primary" />
          <div>
            <CardTitle className="font-headline text-2xl">Partner Kit</CardTitle>
            <CardDescription>Unlock exclusive benefits and resources.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col items-center justify-center space-y-6">
        <div 
          className="w-48 h-48 perspective-1000 cursor-pointer" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close partner kit box' : 'Open partner kit box'}
        >
          <div className={cn("relative w-full h-full preserve-3d transition-transform duration-700", isOpen && "rotate-y-180")}>
            {/* Front of box */}
            <div className="absolute w-full h-full backface-hidden flex items-center justify-center flex-col bg-secondary rounded-lg border-2 border-primary/50 shadow-lg">
                <Zap className="w-16 h-16 text-primary" />
                <p className="mt-2 font-semibold text-primary-foreground">Click to Open</p>
            </div>
            {/* Back of box (content) */}
            <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-secondary rounded-lg border-2 border-primary/50 shadow-lg p-4 flex flex-col items-center justify-center text-center">
              <h4 className="font-bold font-headline text-lg">Kit Includes:</h4>
              <ul className="text-sm list-disc list-inside mt-2 text-muted-foreground space-y-1">
                <li>Branding Guidelines</li>
                <li>Social Media Assets</li>
                <li>Promotional Materials</li>
                <li>Event Passes</li>
              </ul>
            </div>
          </div>
        </div>
        <Button onClick={() => setIsOpen(!isOpen)}>
          <Download className="mr-2 h-4 w-4" />
          {isOpen ? 'Close Kit' : 'Reveal Partner Kit'}
        </Button>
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
