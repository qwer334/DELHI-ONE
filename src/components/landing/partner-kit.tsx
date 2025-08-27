
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Handshake, Zap, Users, Tag, Award, Star, Mail } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger, DialogClose, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function PartnerKit() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const handleApply = () => {
    if (!email || !email.includes('@')) {
      toast({
        title: 'Invalid Email',
        description: 'Please enter a valid email address.',
        variant: 'destructive',
      });
      return;
    }

    const subject = 'New Partner Request';
    const body = `A new society with the email "${email}" has requested to partner with the Delhi Debate League.`;
    window.location.href = `mailto:etant280@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    toast({
        title: 'Success!',
        description: 'Your email client has been opened to send the request.',
    });
  };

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
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Apply as Partner</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Apply for Partnership</DialogTitle>
                  <DialogDescription>
                    Enter your debate society's email address. We'll send your request to our team.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label htmlFor="email" className="text-right">
                      <Mail className="inline h-4 w-4"/> Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="society.email@university.edu"
                      className="col-span-3"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button onClick={handleApply}>Submit Request</Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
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
