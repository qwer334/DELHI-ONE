
"use client";

import { DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Calendar, PartyPopper, Zap, Trophy, PenSquare } from 'lucide-react';

const scheduleItems = [
    {
        icon: PenSquare,
        title: 'Registration Deadline',
        date: '15th September 2025',
        description: 'Registrations are currently open!',
        color: 'text-green-400'
    },
    {
        icon: Zap,
        title: 'Preliminary Round 1',
        date: '4th October 2025',
        description: 'The first wave of debates begins.',
        color: 'text-blue-400'
    },
    {
        icon: Zap,
        title: 'Preliminary Round 2',
        date: '6th - 7th October 2025',
        description: 'The competition intensifies.',
        color: 'text-purple-400'
    },
    {
        icon: Trophy,
        title: 'Grand Finale',
        date: '11th October 2025',
        description: 'Champions will be crowned.',
        color: 'text-yellow-400'
    }
];

export default function ScheduleDialog() {
  return (
    <DialogContent className="max-w-md">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2 font-headline text-2xl">
            <Calendar className="h-6 w-6 text-primary" />
            Event Schedule
        </DialogTitle>
        <DialogDescription>
          Key dates for the Delhi Debate League 2025 Season 1.
        </DialogDescription>
      </DialogHeader>
      <div className="mt-4 space-y-6">
        {scheduleItems.map((item, index) => (
            <div key={index} className="flex items-start gap-4">
                <div className={`mt-1 p-2 bg-secondary rounded-full`}>
                    <item.icon className={`h-5 w-5 ${item.color}`} />
                </div>
                <div>
                    <h4 className="font-semibold text-foreground">{item.title}</h4>
                    <p className="font-bold text-primary">{item.date}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
          </div>
        ))}
      </div>
    </DialogContent>
  );
}
