
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { X, Ticket, CreditCard } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function PaymentInfoPopup() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem('ddlPaymentPopupVisited');
    if (!hasVisited) {
      setIsPopupOpen(true);
      sessionStorage.setItem('ddlPaymentPopupVisited', 'true');

      const timer = setTimeout(() => {
        handleClose(false);
      }, 8000); // Auto-minimize after 8 seconds

      return () => clearTimeout(timer);
    } else {
        setIsMinimized(true);
    }
  }, []);

  const handleClose = (shouldStayMinimized = true) => {
    setIsPopupOpen(false);
    if(shouldStayMinimized){
        setIsMinimized(true);
    }
  };

  const handleOpen = () => {
    setIsPopupOpen(true);
    setIsMinimized(false);
  }

  if (isMinimized && !isPopupOpen) {
    return (
      <Button 
        onClick={handleOpen}
        className="fixed bottom-24 right-4 h-14 w-14 rounded-full shadow-lg z-50 animate-in fade-in zoom-in"
        size="icon"
      >
        <CreditCard className="h-6 w-6" />
        <span className="sr-only">Show Payment Info</span>
      </Button>
    )
  }

  return (
    <Dialog open={isPopupOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="max-w-lg" onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-headline text-2xl">
            <Ticket className="h-6 w-6 text-primary" />
            Payment Information
          </DialogTitle>
          <DialogDescription>
            Registration fees and payment details for DDL 2025 Season 1.
          </DialogDescription>
        </DialogHeader>
        
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="space-y-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-semibold text-foreground">Partner Society Team</h4>
                    <p className="font-bold text-primary text-2xl">₹1500 <span className='text-sm text-muted-foreground font-normal'>INR</span></p>
                </div>
                 <div className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-semibold text-foreground">Individual Team (2 Members)</h4>
                    <p className="font-bold text-primary text-2xl">₹2000 <span className='text-sm text-muted-foreground font-normal'>INR</span></p>
                </div>
                 <p className="text-xs text-muted-foreground">
                    Colleges can request partnership on the website to get up to 3 registrations at ₹1500 INR each, plus exciting goodies for all their teams.
                 </p>
                 <p className="text-xs text-muted-foreground">
                    You can check your registration/payment status on the website 24 hours after registration.
                </p>
            </div>
            <div className="flex flex-col items-center justify-center text-center">
                 <p className="font-semibold mb-2">Scan to Pay via UPI</p>
                 <a href="https://file.forms.app/formfile/68af2825ad4c9d000216b5ed/f70bb888-835e-11f0-8a0d-0242ac120004" target="_blank" rel="noopener noreferrer">
                    <Image 
                        src="https://file.forms.app/formfile/68af2825ad4c9d000216b5ed/f70bb888-835e-11f0-8a0d-0242ac120004"
                        alt="UPI QR Code"
                        width={200}
                        height={200}
                        className="rounded-lg border shadow-md"
                        data-ai-hint="qr code"
                    />
                 </a>
                 <p className="text-xs text-muted-foreground mt-2">(Click QR code to enlarge)</p>
            </div>
        </div>

        <button 
          onClick={() => handleClose()} 
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close and Minimize</span>
        </button>
      </DialogContent>
    </Dialog>
  );
}
