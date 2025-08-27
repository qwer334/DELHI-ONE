
"use client";

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Heart, Mail } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { DialogClose } from '@radix-ui/react-dialog';

export default function SponsorShowcase() {
  return (
    <section>
      <div className="text-center mb-8">
        <h2 className="font-headline text-4xl md:text-5xl font-bold">Our Sponsors</h2>
        <p className="text-lg text-muted-foreground mt-2">ZYNQ is our Title Sponsor, powering the future of debate.</p>
      </div>
      <div className="flex flex-col items-center">
        <Card className="bg-card/50 overflow-hidden group w-full max-w-sm">
          <CardContent className="flex flex-col items-center justify-center p-6 transition-all duration-300 group-hover:bg-primary/10 relative">
             <Badge variant="secondary" className="absolute top-4 right-4 bg-primary/20 text-primary-foreground">Title Sponsor</Badge>
             <Image
                src="https://instagram.fdel73-1.fna.fbcdn.net/v/t51.2885-19/518208006_17845772067525613_5780901540898299447_n.jpg?stp=dst-jpg_s320x320_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fdel73-1.fna.fbcdn.net&_nc_cat=101&_nc_oc=Q6cZ2QF5Vu2XQ9IAjj1jWMz7_9zkP8wabxwhfo24Q-39fvn_J_B0HkZ0imX5F41wRST13wCOLAPDH0gabB3iHMSZ1Tan&_nc_ohc=RHjFNaTcA1QQ7kNvwFjEatJ&_nc_gid=SMbM8uAVNc9pVUZnJzbNfQ&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AfVUKRTEWXSn73ttfVJtlXyxqAlo0bUKl5FEqxdF2rQUow&oe=68B51D83&_nc_sid=8b3546"
                alt={`ZYNQ logo`}
                width={150}
                height={150}
                className="transition-all duration-300 group-hover:scale-110 rounded-full"
              />
              <p className="font-headline text-2xl font-bold mt-4">ZYNQ</p>
          </CardContent>
        </Card>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="mt-8 font-bold" size="lg">
                <Heart className="mr-2"/>
                Sponsor Us
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Become a Sponsor</DialogTitle>
              <DialogDescription>
                We'd love to partner with you. To get started, please send an email to our sponsorship team.
              </DialogDescription>
            </DialogHeader>
            <div className="flex items-center space-x-2">
              <div className="grid flex-1 gap-2">
                <a href="mailto:zynqapp@gmail.com" className="font-mono text-sm font-semibold p-3 bg-muted rounded-md flex items-center gap-2">
                  <Mail className="h-4 w-4" /> zynqapp@gmail.com
                </a>
              </div>
            </div>
            <DialogFooter className="sm:justify-start">
              <DialogClose asChild>
                <Button type="button" variant="secondary">
                  Close
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
