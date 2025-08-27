import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const sponsors = [
  { name: 'Innovate Corp', hint: 'tech logo' },
  { name: 'Quantum Solutions', hint: 'consulting logo' },
  { name: 'Apex Gear', hint: 'sports logo' },
  { name: 'Starlight Media', hint: 'media logo' },
  { name: 'EconoSphere', hint: 'finance logo' },
  { name: 'Vertex Education', hint: 'education logo' },
  { name: 'Nexus Foods', hint: 'food logo' },
  { name: 'Aura Health', hint: 'health logo' },
];

export default function SponsorShowcase() {
  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="font-headline text-4xl md:text-5xl font-bold">Our Sponsors</h2>
        <p className="text-lg text-muted-foreground mt-2">Powering the future of debate, together.</p>
      </div>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {sponsors.map((sponsor, index) => (
            <CarouselItem key={index} className="md:basis-1/3 lg:basis-1/5">
              <div className="p-1">
                <Card className="bg-card/50 overflow-hidden group">
                  <CardContent className="flex aspect-video items-center justify-center p-6 transition-all duration-300 group-hover:bg-primary/10">
                     <Image
                        src={`https://picsum.photos/seed/${sponsor.name}/200/100`}
                        alt={`${sponsor.name} logo`}
                        data-ai-hint={sponsor.hint}
                        width={150}
                        height={75}
                        className="grayscale transition-all duration-300 group-hover:grayscale-0 group-hover:scale-110"
                      />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </section>
  );
}
