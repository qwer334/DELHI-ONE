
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
                <div className="flex flex-col h-full justify-center items-center text-center">
                    <h3 className="font-headline text-2xl mb-4">The Grand Finale</h3>
                    <p className="text-muted-foreground mb-6 max-w-2xl">
                        The final showdown for the title of DDL 2025 Champion! The top 7 teams will compete for the ultimate prize.
                    </p>
                    <div className="flex flex-wrap justify-center gap-6 text-lg">
                        <div className="flex items-center gap-2">
                        <Calendar className="h-6 w-6 text-primary" />
                        <p><strong>Date:</strong> 11th October</p>
                        </div>
                        <div className="flex items-center gap-2">
                        <Users className="h-6 w-6 text-primary" />
                        <p>Top 7 teams</p>
                        </div>
                        <div className="flex items-center gap-2">
                        <Trophy className="h-6 w-6 text-primary" />
                        <p>Championship Title</p>
                        </div>
                    </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </TooltipProvider>
      </Tabs>
    </section>
  );
}
