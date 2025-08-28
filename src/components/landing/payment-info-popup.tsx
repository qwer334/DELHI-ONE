
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { X, Ticket, CreditCard, QrCode, PartyPopper } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function PaymentInfoPopup() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // This timeout ensures the component renders only after the initial client render,
    // which helps to avoid hydration errors caused by browser extensions.
    const timeoutId = setTimeout(() => setIsClient(true), 1);
    
    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (isClient) {
      const timeoutId = setTimeout(() => {
          setIsPopupOpen(true);
      }, 500); 

      return () => clearTimeout(timeoutId);
    }
  }, [isClient]);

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

  if (!isClient) {
    return null;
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
      <DialogContent className="max-w-lg" onInteractOutside={(e) => { e.preventDefault(); handleClose(); }}>
        <DialogHeader className="text-center">
            <div className="flex justify-center items-center">
                <PartyPopper className="h-8 w-8 text-primary" />
            </div>
            <DialogTitle className="font-headline text-3xl font-bold">
                Welcome to the Delhi Debate League!
            </DialogTitle>
            <DialogDescription className="text-lg text-muted-foreground !mt-4">
                Got the gift of gab? The prize pool is waiting for a worthy champion. Could it be you?
            </DialogDescription>
        </DialogHeader>

        <Separator className="my-4" />
        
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
                    Colleges can request partnership on the website to get up to 5 registrations at ₹1500 INR each, plus exciting goodies for all their teams. Partner society applications are free. Limited slots for partners, apply fast!
                 </p>
                 <p className="text-xs text-muted-foreground">
                    You can check your registration/payment status on the website 24 hours after registration.
                </p>
            </div>
            <div className="flex flex-col items-center justify-center text-center space-y-4 pt-4 md:pt-0">
                 <p className="font-semibold">Pay via UPI</p>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="outline">
                            <QrCode className="mr-2 h-4 w-4" />
                            Show QR Code
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-xs">
                         <DialogHeader>
                            <DialogTitle>Scan to Pay</DialogTitle>
                         </DialogHeader>
                         <div className="flex justify-center p-4">
                            <a href="https://file.forms.app/formfile/68af2825ad4c9d000216b5ed/f70bb888-835e-11f0-8a0d-0242ac120004" target="_blank" rel="noopener noreferrer">
                                <Image 
                                    src="https://file.forms.app/formfile/68af2825ad4c9d000216b5ed/f70bb888-835e-11f0-8a0d-0242ac120004"
                                    alt="UPI QR Code"
                                    width={250}
                                    height={250}
                                    className="rounded-lg border shadow-md"
                                    data-ai-hint="qr code"
                                />
                            </a>
                         </div>
                    </DialogContent>
                </Dialog>
            </div>
        </div>

        <button 
          onClick={() => handleClose()} 
          aria-label="Close and Minimize"
          className="absolute right-4 top-4 rounded-sm p-1 opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-background/50 hover:bg-background"
        >
          <X className="h-5 w-5" />
        </button>
      </DialogContent>
    </Dialog>
  );
}
