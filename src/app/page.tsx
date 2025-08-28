import Header from '@/components/landing/header';
import HeroSection from '@/components/landing/hero-section';
import EventStructure from '@/components/landing/event-structure';
import PrizePool from '@/components/landing/prize-pool';
import SponsorShowcase from '@/components/landing/sponsor-showcase';
import PartnerKit from '@/components/landing/partner-kit';
import Footer from '@/components/landing/footer';
import VerificationCheck from '@/components/landing/verification-check';
import PaymentInfoPopup from '@/components/landing/payment-info-popup';
import Marquee from '@/components/landing/marquee';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Marquee text="Partner society applications are free. Limited slots for partners, apply fast!" />
      <PaymentInfoPopup />
      <Header />
      <main className="flex-1">
        <HeroSection />
        <div className="container mx-auto px-4 py-16 sm:py-24 space-y-24">
          <EventStructure />
          <PrizePool />
          <VerificationCheck />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div className="md:col-span-1">
               <SponsorShowcase />
            </div>
            <div className="md:col-span-1">
              <PartnerKit />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
