
"use client";

import { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Laptop, Mic, Trophy, Users, Star, Video, Crown, Award, Calendar } from "lucide-react";

const finalists = [
  { name: "Logic Lords", rank: 1 },
  { name: "Rhetoric Rebels", rank: 2 },
];

export default function EventStructure() {
  const [activeTab, setActiveTab] = useState("online");

  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="font-headline text-4xl md:text-5xl font-bold">Event Structure</h2>
        <p className="text-lg text-muted-foreground mt-2">From intense online qualifiers to the grand stage finale.</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="online"><Laptop className="mr-2 h-4 w-4" />Online Rounds</TabsTrigger>
          <TabsTrigger value="semifinals"><Mic className="mr-2 h-4 w-4" />Semi-Finals</TabsTrigger>
          <TabsTrigger value="finals"><Trophy className="mr-2 h-4 w-4" />Grand Finale</TabsTrigger>
        </TabsList>
        
        <TooltipProvider>
          <TabsContent value="online">
            <Card className="mt-6 overflow-hidden">
              <CardContent className="p-6">
                <div className="flex flex-col h-full justify-center items-center text-center">
                  <h3 className="font-headline text-2xl mb-4">Online Qualifiers</h3>
                  <p className="text-muted-foreground mb-6 max-w-2xl">
                    The initial battleground where teams from across the nation compete in a fully online format. Two preliminary rounds with dynamic scoring will determine who moves on.
                  </p>
                  <div className="flex flex-wrap justify-center gap-6 text-lg">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-6 w-6 text-primary" />
                      <p><strong>Dates:</strong> 1st - 7th October</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-6 w-6 text-primary" /> 
                      <p>Open to all university teams</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Trophy className="h-6 w-6 text-primary" />
                      <p>Top 15 teams qualify</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="semifinals">
            <Card className="mt-6">
              <CardContent className="p-6">
                <div className="flex flex-col h-full justify-center items-center text-center">
                  <h3 className="font-headline text-2xl mb-4">Semi-Finals Stage</h3>
                  <p className="text-muted-foreground mb-6 max-w-2xl">
                    The top 15 teams face off in a high-stakes, single-elimination bracket. The entire event will be live-streamed for a global audience.
                  </p>
                  <div className="flex flex-wrap justify-center gap-6 text-lg">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-6 w-6 text-primary" />
                      <p><strong>Date:</strong> 11th October</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-6 w-6 text-primary" />
                      <p>15 qualifying teams</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Video className="h-6 w-6 text-primary" />
                      <p>Live streamed event</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="finals">
            <Card className="mt-6">
              <CardContent className="p-6 text-center">
                <h3 className="font-headline text-2xl mb-6">The Grand Finale</h3>
                 <div className="flex justify-center items-end space-x-8">
                    {/* Finalist 2 */}
                    <div className="transition-all duration-700 delay-300 transform-gpu" style={{ transform: activeTab === 'finals' ? 'translateY(0)' : 'translateY(100%)', opacity: activeTab === 'finals' ? 1 : 0 }}>
                       <Avatar className="h-24 w-24 mb-2 border-4 border-secondary">
                          <AvatarImage src={`https://picsum.photos/seed/${finalists[1].name}/120`} data-ai-hint="person avatar" />
                          <AvatarFallback>{finalists[1].name.charAt(0)}</AvatarFallback>
                       </Avatar>
                       <div className="h-24 w-32 bg-secondary rounded-t-lg flex flex-col justify-center items-center shadow-inner">
                          <Award className="h-8 w-8 text-secondary-foreground" />
                          <p className="font-bold mt-1">{finalists[1].name}</p>
                          <p className="text-sm text-muted-foreground">Runner-up</p>
                       </div>
                    </div>
                    {/* Champion */}
                     <div className="transition-all duration-700 transform-gpu" style={{ transform: activeTab === 'finals' ? 'translateY(0)' : 'translateY(100%)', opacity: activeTab === 'finals' ? 1 : 0 }}>
                       <Avatar className="h-32 w-32 mb-2 border-4 border-primary">
                          <AvatarImage src={`https://picsum.photos/seed/${finalists[0].name}/120`} data-ai-hint="person avatar" />
                          <AvatarFallback>{finalists[0].name.charAt(0)}</AvatarFallback>
                       </Avatar>
                       <div className="h-36 w-40 bg-primary rounded-t-lg flex flex-col justify-center items-center shadow-inner">
                          <Crown className="h-12 w-12 text-primary-foreground" />
                          <p className="font-bold text-lg mt-1 text-primary-foreground">{finalists[0].name}</p>
                           <p className="text-md text-background/80">Champion</p>
                       </div>
                    </div>
                 </div>
                 <p className="mt-8 text-muted-foreground">The final showdown for the title of DDL 2025 Champion!</p>
              </CardContent>
            </Card>
          </TabsContent>
        </TooltipProvider>
      </Tabs>
    </section>
  );
}
