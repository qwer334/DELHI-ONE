"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Laptop, Mic, Trophy, Users, Star, Video, Crown, Award, Calendar, ChevronRight } from "lucide-react";

const onlineRounds = {
  teamA: "Debate-a-Saurus",
  teamB: "Argue-Nauts",
  topic: "Impact of AI on Modern Workplaces",
  rules: "7-min speeches, 3-min rebuttals. POIs allowed."
};

const semiFinalists = [
  { name: "Logic Lords", rank: 1 },
  { name: "Rhetoric Rebels", rank: 2 },
  { name: "Dialectic Dynamos", rank: 3 },
  { name: "Ethos Enforcers", rank: 4 },
];

const finalists = [
  { name: "Logic Lords", rank: 1 },
  { name: "Rhetoric Rebels", rank: 2 },
];

export default function EventStructure() {
  const [activeTab, setActiveTab] = useState("online");
  const [podiumVisible, setPodiumVisible] = useState(false);

  useEffect(() => {
    if (activeTab === 'semifinals') {
      const timer = setTimeout(() => setPodiumVisible(true), 100);
      return () => clearTimeout(timer);
    } else {
      setPodiumVisible(false);
    }
  }, [activeTab]);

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
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                  <div className="md:col-span-2">
                    <div className="relative aspect-video rounded-lg p-4 flex flex-col items-center justify-center bg-muted border">
                      <div className="w-full h-full bg-background rounded-md p-4 flex items-center justify-around">
                         <Tooltip>
                          <TooltipTrigger asChild>
                            <div className="flex flex-col items-center space-y-2 text-center">
                              <Avatar className="h-16 w-16 md:h-20 md:w-20 border-4 border-primary/50 transition-transform hover:scale-110">
                                <AvatarImage src="https://picsum.photos/seed/teamA/100" data-ai-hint="person avatar" />
                                <AvatarFallback>A</AvatarFallback>
                              </Avatar>
                              <span className="font-bold text-sm md:text-base">{onlineRounds.teamA}</span>
                            </div>
                           </TooltipTrigger>
                           <TooltipContent>
                             <p><strong>Topic:</strong> {onlineRounds.topic}</p>
                             <p><strong>Rules:</strong> {onlineRounds.rules}</p>
                           </TooltipContent>
                         </Tooltip>
                        
                        <span className="text-2xl font-bold text-primary mx-4">VS</span>

                        <Tooltip>
                           <TooltipTrigger asChild>
                            <div className="flex flex-col items-center space-y-2 text-center">
                               <Avatar className="h-16 w-16 md:h-20 md:w-20 border-4 border-primary/50 transition-transform hover:scale-110">
                                <AvatarImage src="https://picsum.photos/seed/teamB/100" data-ai-hint="person avatar" />
                                <AvatarFallback>B</AvatarFallback>
                               </Avatar>
                               <span className="font-bold text-sm md:text-base">{onlineRounds.teamB}</span>
                             </div>
                           </TooltipTrigger>
                           <TooltipContent>
                             <p><strong>Topic:</strong> {onlineRounds.topic}</p>
                             <p><strong>Rules:</strong> {onlineRounds.rules}</p>
                           </TooltipContent>
                         </Tooltip>
                      </div>
                      <div className="w-[105%] h-5 bg-secondary rounded-b-md absolute -bottom-2 border-x border-b" />
                    </div>
                  </div>
                  <div className="flex flex-col h-full">
                    <h3 className="font-headline text-xl mb-2">Online Qualifiers</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      The initial battleground where teams from across the nation compete in a fully online format.
                    </p>
                    <ul className="space-y-3 text-sm flex-grow">
                      <li className="flex items-start"><Calendar className="mr-2 h-4 w-4 text-primary mt-0.5 shrink-0" /> <span><strong>Dates:</strong> 1st - 7th October</span></li>
                      <li className="flex items-start"><Users className="mr-2 h-4 w-4 text-primary mt-0.5 shrink-0" /> <span>Open to all university teams</span></li>
                      <li className="flex items-start"><Trophy className="mr-2 h-4 w-4 text-primary mt-0.5 shrink-0" /> <span>Top 15 teams qualify for the semi-finals</span></li>
                      <li className="flex items-start"><Laptop className="mr-2 h-4 w-4 text-primary mt-0.5 shrink-0" /> <span>Two preliminary rounds with dynamic scoring</span></li>
                    </ul>
                    <Button variant="outline" className="mt-6 w-full">
                      View Round Details <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="semifinals">
            <Card className="mt-6">
              <CardContent className="p-6">
                 <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2">
                      <h3 className="font-headline text-xl mb-4 text-center">Semi-Finals Stage</h3>
                      <div className="bg-muted aspect-video rounded-lg p-6 flex items-end justify-center space-x-4 border relative overflow-hidden">
                          {semiFinalists.map((team, index) => (
                           <div key={team.rank} 
                                className="flex flex-col items-center transition-all duration-500"
                                style={{ 
                                  transform: podiumVisible ? 'translateY(0)' : 'translateY(100%)',
                                  transitionDelay: `${index * 100}ms`,
                                  opacity: podiumVisible ? 1 : 0
                                }}>
                             <Tooltip>
                               <TooltipTrigger asChild>
                                  <Avatar className="h-12 w-12 mb-2 border-2 border-primary hover:border-accent cursor-pointer">
                                    <AvatarImage src={`https://picsum.photos/seed/${team.name}/80`} data-ai-hint="person avatar" />
                                    <AvatarFallback>{team.name.charAt(0)}</AvatarFallback>
                                  </Avatar>
                               </TooltipTrigger>
                               <TooltipContent>Top Qualifier #{team.rank}</TooltipContent>
                             </Tooltip>
                             <div className={`bg-card p-2 rounded-t-md shadow-md text-center w-24 h-${16 - team.rank * 2}`}>
                               <p className="font-bold text-sm">{team.name}</p>
                               <p className="text-xs text-muted-foreground">Rank {team.rank}</p>
                             </div>
                           </div>
                        ))}
                         <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-background/50 to-transparent" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-headline text-xl mb-4">The Finalists Emerge</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        The top teams face off in a high-stakes, single-elimination bracket.
                      </p>
                      <ul className="space-y-3 text-sm">
                        <li className="flex items-center"><Users className="mr-2 h-4 w-4 text-primary" /> 4 qualifying teams</li>
                        <li className="flex items-center"><Star className="mr-2 h-4 w-4 text-primary" /> Single elimination bracket</li>
                        <li className="flex items-center"><Video className="mr-2 h-4 w-4 text-primary" /> Live streamed event</li>
                      </ul>
                       <div className="mt-6">
                          <h4 className="font-semibold mb-2">Audience & VIPs</h4>
                          <div className="flex space-x-2">
                             {[...Array(5)].map((_, i) => <Users key={i} className="h-6 w-6 text-muted-foreground animate-pulse" style={{animationDelay: `${i*100}ms`}}/>)}
                             {[...Array(2)].map((_, i) => <Star key={i} className="h-6 w-6 text-primary animate-pulse" style={{animationDelay: `${(i+5)*100}ms`}}/>)}
                          </div>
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
