import Header from '@/components/landing/header';
import HeroSection from '@/components/landing/hero-section';
import EventStructure from '@/components/landing/event-structure';
import PrizePool from '@/components/landing/prize-pool';
import ArgumentSpark from '@/components/landing/argument-spark';
import SponsorShowcase from '@/components/landing/sponsor-showcase';
import PartnerKit from '@/components/landing/partner-kit';
import Footer from '@/components/landing/footer';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <div className="container mx-auto px-4 py-16 sm:py-24 space-y-24">
          <EventStructure />
          <PrizePool />
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-3">
              <ArgumentSpark />
            </div>
            <div className="lg:col-span-2">
              <PartnerKit />
            </div>
          </div>
          <SponsorShowcase />
        </div>
      </main>
      <Footer />
    </div>
  );
}
