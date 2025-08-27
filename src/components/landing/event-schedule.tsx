import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Calendar, Mic, Trophy, Users } from "lucide-react";

const events = [
  {
    date: "Aug 15, 2025",
    title: "Registration Opens",
    description: "Teams can officially register for DDL 2025 Season 1.",
    icon: <Users className="h-6 w-6" />,
    details: "Online registration portal will go live. Early bird discounts available for the first 48 hours."
  },
  {
    date: "Sep 30, 2025",
    title: "Registration Closes",
    description: "Final day for team registrations.",
    icon: <Users className="h-6 w-6 text-destructive" />,
    details: "All team rosters must be finalized. No new registrations will be accepted after 11:59 PM IST."
  },
  {
    date: "Oct 12-13, 2025",
    title: "Preliminary Rounds",
    description: "The battle begins with 6 preliminary rounds of intense debate.",
    icon: <Mic className="h-6 w-6" />,
    details: "British Parliamentary format. All rounds will be held at Delhi University campus. Topics released 15 minutes prior to each round."
  },
  {
    date: "Oct 14, 2025",
    title: "Quarter & Semi-Finals",
    description: "The top teams advance to the knockout stages.",
    icon: <Mic className="h-6 w-6" />,
    details: "The top 16 teams from prelims break. Intense single-elimination rounds to determine the finalists."
  },
  {
    date: "Oct 15, 2025",
    title: "Grand Finale & Awards",
    description: "The ultimate showdown to crown the champions of DDL 2025.",
    icon: <Trophy className="h-6 w-6 text-primary" />,
    details: "The final debate will be held at the grand auditorium, followed by the award ceremony and closing dinner."
  },
];

export default function EventSchedule() {
  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="font-headline text-4xl md:text-5xl font-bold">Event Timeline</h2>
        <p className="text-lg text-muted-foreground mt-2">Follow the journey from registration to the grand finale.</p>
      </div>
      <div className="relative">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-border/40 rounded-full" />
        <TooltipProvider>
          {events.map((event, index) => (
            <div key={index} className={`relative flex items-center justify-center mb-12`}>
              <div className={`w-[calc(50%-2.5rem)] flex ${index % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                <Tooltip delayDuration={100}>
                  <TooltipTrigger asChild>
                    <Card className={`w-full max-w-sm shadow-lg hover:shadow-primary/20 transition-shadow duration-300 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                      <CardHeader>
                        <CardTitle className="font-headline">{event.title}</CardTitle>
                        <CardDescription className="flex items-center gap-2" style={{justifyContent: index % 2 === 0 ? 'flex-end' : 'flex-start'}}>
                          <Calendar className="h-4 w-4" />
                          <span>{event.date}</span>
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p>{event.description}</p>
                      </CardContent>
                    </Card>
                  </TooltipTrigger>
                  <TooltipContent side={index % 2 === 0 ? 'left' : 'right'}>
                    <p>{event.details}</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 bg-background p-2 rounded-full border-4 border-primary">
                {event.icon}
              </div>
            </div>
          ))}
        </TooltipProvider>
      </div>
    </section>
  );
}
