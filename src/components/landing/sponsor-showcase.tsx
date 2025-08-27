import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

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
                src={`https://picsum.photos/seed/ZYNQ/400/200`}
                alt={`ZYNQ logo`}
                data-ai-hint="tech company logo"
                width={300}
                height={150}
                className="transition-all duration-300 group-hover:scale-110"
              />
              <p className="font-headline text-2xl font-bold mt-4">ZYNQ</p>
          </CardContent>
        </Card>
        <Button className="mt-8 font-bold" size="lg" asChild>
            <a href="#">
                <Heart className="mr-2"/>
                Sponsor Us
            </a>
        </Button>
      </div>
    </section>
  );
}
