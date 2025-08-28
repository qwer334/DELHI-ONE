
"use client";

import { useState, useEffect } from 'react';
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
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Marquee text="Partner society applications are free. Limited slots for partners, apply fast!" />
      
      {isClient ? <PaymentInfoPopup /> : null}

      <Header />
      <main className="flex-1">
        {isClient ? (
          <>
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
          </>
        ) : (
          <div className="space-y-8">
            <Skeleton className="h-[60vh] w-full" />
            <div className="container mx-auto px-4 py-16 sm:py-24 space-y-24">
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-64 w-full" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <Skeleton className="h-96 w-full" />
                <Skeleton className="h-96 w-full" />
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
