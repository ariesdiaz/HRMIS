
"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/ui-custom/page-header";
import { TalentService } from "@/services/talent.service";
import { TalentProfile, SuccessionPlan, Recognition, DevelopmentGoal } from "@/types/talent.types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { 
  BarChart3, 
  Network, 
  Trophy, 
  Compass, 
  Search, 
  Filter, 
  ArrowRight,
  ShieldCheck,
  Star,
  Users2,
  BrainCircuit,
  Award,
  TrendingUp,
  Plus
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/auth-context";
import { cn } from "@/lib/utils";

export default function TalentManagementPage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<TalentProfile | null>(null);
  const [goals, setGoals] = useState<DevelopmentGoal[]>([]);
  const [recognitions, setRecognitions] = useState<Recognition[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user) return;
      const [prof, g, rec] = await Promise.all([
        TalentService.getTalentProfile(user.id),
        TalentService.getGoals(user.id),
        TalentService.getRecognitions(user.id)
      ]);
      setProfile(prof);
      setGoals(g);
      setRecognitions(rec);
      setIsLoading(false);
    };
    load();
  }, [user]);

  if (isLoading || !profile) return <div className="p-20 text-center text-slate-400 font-bold animate-pulse">SYNCHRONIZING TALENT REGISTRY...</div>;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <PageHeader 
        title="Talent Intelligence" 
        subtitle="Succession planning, career development, and institutional recognition."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className={cn(
          "border-l-4 shadow-sm",
          profile.performance === 'High' ? "border-l-success" : "border-l-primary"
        )}>
          <CardContent className="p-5">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Talent Classification</p>
            <h3 className="text-2xl font-bold font-headline mt-1">9-Box: Star Talent</h3>
            <Badge className="bg-primary mt-2 text-[9px] font-bold uppercase h-4">High Potential</Badge>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-accent shadow-sm">
          <CardContent className="p-5">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Succession Readiness</p>
            <h3 className="text-2xl font-bold font-headline mt-1">Ready Now</h3>
            <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase">For 02 Critical Positions</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-400 shadow-sm">
          <CardContent className="p-5">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Institutional Awards</p>
            <h3 className="text-3xl font-bold font-headline mt-1">{recognitions.length}</h3>
            <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-tighter">Last: Personnel of the Year</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-warning shadow-sm">
          <CardContent className="p-5">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Development Completion</p>
            <h3 className="text-3xl font-bold font-headline mt-1">48%</h3>
            <Progress value={48} className="h-1 mt-2 bg-slate-100" />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="roadmap" className="w-full">
        <div className="bg-white p-1 rounded-xl border shadow-sm mb-8 overflow-x-auto no-scrollbar">
          <TabsList className="bg-transparent h-12 gap-1 px-1">
            <TabsTrigger value="roadmap" className="data-[state=active]:bg-primary data-[state=active]:text-white h-10 px-6 rounded-lg font-bold transition-all text-xs flex items-center gap-2">
              <Compass size={14} /> Career Roadmap
            </TabsTrigger>
            <TabsTrigger value="matrix" className="data-[state=active]:bg-primary data-[state=active]:text-white h-10 px-6 rounded-lg font-bold transition-all text-xs flex items-center gap-2">
              <BarChart3 size={14} /> Talent Matrix (9-Box)
            </TabsTrigger>
            <TabsTrigger value="succession" className="data-[state=active]:bg-primary data-[state=active]:text-white h-10 px-6 rounded-lg font-bold transition-all text-xs flex items-center gap-2">
              <Network size={14} /> Succession pipeline
            </TabsTrigger>
            <TabsTrigger value="recognitions" className="data-[state=active]:bg-primary data-[state=active]:text-white h-10 px-6 rounded-lg font-bold transition-all text-xs flex items-center gap-2">
              <Trophy size={14} /> Recognition & Awards
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="roadmap" className="space-y-8 focus-visible:outline-none">
           <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              <div className="lg:col-span-3 space-y-6">
                 <div className="flex items-center justify-between px-2">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest">Active Development Goals (IDP)</h4>
                    <Button size="sm" variant="outline" className="h-8 text-[10px] font-bold border-slate-200">New Goal</Button>
                 </div>
                 <div className="space-y-4">
                    {goals.map(goal => (
                      <Card key={goal.id} className="border-slate-200 hover:shadow-md transition-shadow">
                         <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-6">
                               <div className="flex items-start gap-4">
                                  <div className="h-10 w-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary">
                                     <BrainCircuit size={20} />
                                  </div>
                                  <div>
                                     <h5 className="text-sm font-bold text-slate-900">{goal.title}</h5>
                                     <p className="text-xs text-slate-500 mt-1 leading-relaxed">{goal.description}</p>
                                  </div>
                               </div>
                               <Badge variant="outline" className="text-[8px] font-bold uppercase tracking-widest border-slate-100 bg-slate-50">{goal.type}</Badge>
                            </div>
                            <div className="space-y-3">
                               <div className="flex justify-between text-[10px] font-bold">
                                  <span className="text-slate-400 uppercase tracking-widest">Skill Maturity</span>
                                  <span className="text-primary">{goal.completionPercentage}%</span>
                               </div>
                               <Progress value={goal.completionPercentage} className="h-1.5" />
                            </div>
                            <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
                               <div className="flex items-center gap-2 text-[9px] font-bold text-slate-400 uppercase">
                                  <Star size={12} className="text-warning fill-warning" />
                                  <span>Target: {goal.targetDate}</span>
                               </div>
                               <Button variant="ghost" size="sm" className="h-7 text-[10px] font-bold text-primary uppercase">Track Evidence</Button>
                            </div>
                         </CardContent>
                      </Card>
                    ))}
                 </div>
              </div>

              <div className="lg:col-span-2 space-y-6">
                 <Card className="bg-slate-900 text-white shadow-xl overflow-hidden">
                    <div className="p-8 space-y-6">
                       <div className="flex items-center gap-3">
                          <div className="bg-success h-8 w-8 rounded-lg flex items-center justify-center">
                             <TrendingUp size={16} />
                          </div>
                          <h5 className="font-bold text-sm uppercase tracking-widest">Promotion Candidate</h5>
                       </div>
                       <p className="text-[11px] leading-relaxed text-white/60 font-medium">
                          Based on your <strong>Star Talent</strong> classification and 92.5% IPCR average, you have been shortlisted for the 2025 Executive Leadership fast-track.
                       </p>
                       <div className="pt-4 border-t border-white/10 space-y-4">
                          <div className="flex items-center gap-4">
                             <div className="h-12 w-12 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center font-bold text-xl">03</div>
                             <div>
                                <p className="text-[10px] font-bold text-white/40 uppercase">Pre-requisite Skills</p>
                                <p className="text-xs font-bold">Pending Completion</p>
                             </div>
                          </div>
                       </div>
                       <Button className="w-full bg-success hover:bg-success/90 text-white font-bold h-11">View Career Path</Button>
                    </div>
                 </Card>
              </div>
           </div>
        </TabsContent>

        <TabsContent value="matrix" className="focus-visible:outline-none">
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-2 border-slate-200 shadow-sm overflow-hidden aspect-square md:aspect-auto min-h-[500px] flex flex-col">
                 <CardHeader className="bg-slate-50/50 border-b py-4">
                    <div className="flex items-center justify-between">
                       <CardTitle className="text-xs font-bold uppercase tracking-[0.2em]">Institutional 9-Box Grid</CardTitle>
                       <div className="flex gap-2">
                          <Badge variant="outline" className="bg-white text-slate-500 font-bold text-[9px]">FY 2024</Badge>
                       </div>
                    </div>
                 </CardHeader>
                 <CardContent className="flex-1 p-6 flex flex-col">
                    <div className="flex-1 grid grid-cols-3 grid-rows-3 gap-2 relative">
                       {/* Labels */}
                       <div className="absolute -left-10 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Potential</div>
                       <div className="absolute left-1/2 -bottom-8 -translate-x-1/2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Performance</div>

                       {/* Grid Boxes (1-9) */}
                       {[9, 8, 7, 6, 5, 4, 3, 2, 1].reverse().map(box => (
                         <div 
                           key={box} 
                           className={cn(
                             "border rounded-xl flex items-center justify-center text-xs font-bold transition-all relative group",
                             box === profile.boxIndex ? "bg-primary border-primary text-white shadow-xl scale-[1.02] z-10" : "bg-slate-50 border-slate-100 text-slate-400 hover:bg-white hover:border-slate-200"
                           )}
                         >
                            <span className={cn("text-[10px] opacity-40 group-hover:opacity-100", box === profile.boxIndex && "opacity-100")}>{box}</span>
                            {box === profile.boxIndex && (
                              <div className="absolute -top-1 -right-1 h-3 w-3 bg-accent rounded-full border-2 border-white shadow-sm" />
                            )}
                         </div>
                       ))}
                    </div>
                    <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-center">
                       <p className="text-xs font-bold text-slate-400 uppercase mb-2">Registry Snapshot</p>
                       <p className="text-sm font-bold text-slate-900 leading-relaxed">
                          You are currently positioned in <strong>Box {profile.boxIndex} (Star)</strong>. <br/> This classification is used to prioritize development funding and succession nominations.
                       </p>
                    </div>
                 </CardContent>
              </Card>

              <div className="space-y-6">
                 <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest px-2">Matrix Analysis</h4>
                 <div className="space-y-4">
                    {[
                      { label: 'Performance Rank', value: profile.performance, color: 'text-success' },
                      { label: 'Potential Rank', value: profile.potential, color: 'text-primary' },
                      { label: 'Risk of Leaving', value: profile.riskOfLeaving, color: 'text-warning' },
                      { label: 'Impact of Loss', value: profile.impactOfLoss, color: 'text-destructive' },
                    ].map(item => (
                      <Card key={item.label} className="border-slate-200">
                         <CardContent className="p-4 flex items-center justify-between">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.label}</span>
                            <span className={cn("text-xs font-bold uppercase", item.color)}>{item.value}</span>
                         </CardContent>
                      </Card>
                    ))}
                 </div>

                 <Card className="bg-primary/5 border-primary/10 border-2 border-dashed">
                    <CardContent className="p-6 space-y-3">
                       <div className="flex items-center gap-2 text-primary">
                          <ShieldCheck size={18} />
                          <span className="text-xs font-bold uppercase">Policy Guard</span>
                       </div>
                       <p className="text-[10px] leading-relaxed text-slate-500 font-medium">
                          The 9-Box classification is refreshed automatically every <strong>January</strong> based on the average IPCR rating of the previous three (3) years and peer potential reviews.
                       </p>
                    </CardContent>
                 </Card>
              </div>
           </div>
        </TabsContent>

        <TabsContent value="succession" className="focus-visible:outline-none">
           <Card className="border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b bg-slate-50/50 flex justify-between items-center">
                 <div className="flex items-center gap-2">
                    <Network size={16} className="text-primary" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Succession Pipeline</span>
                 </div>
              </div>
              <div className="p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
                <div className="bg-primary/5 p-8 rounded-3xl mb-6 text-primary shadow-inner">
                  <Users2 size={64} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 font-headline">Pipeline Mapping</h3>
                <p className="text-slate-500 max-w-sm mt-3 leading-relaxed font-medium text-sm">
                  You have been nominated as a potential successor for <strong>02 critical institutional roles</strong>. <br/> Your readiness status is currently being audited by the HR Committee.
                </p>
                <div className="mt-10 flex gap-4">
                  <Button variant="outline" className="border-primary/20 text-primary h-11 px-8 font-bold uppercase text-[10px] tracking-widest">
                    View Successor Profile
                  </Button>
                  <Button className="bg-primary h-11 px-10 shadow-lg shadow-primary/20 font-bold uppercase text-[10px] tracking-widest">
                    Request Readiness Audit
                  </Button>
                </div>
              </div>
           </Card>
        </TabsContent>

        <TabsContent value="recognitions" className="focus-visible:outline-none">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recognitions.map(rec => (
                <Card key={rec.id} className="group hover:shadow-xl transition-all duration-500 border-slate-200 overflow-hidden">
                   <div className="h-2 bg-gradient-to-r from-warning to-amber-300" />
                   <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                         <div className="h-12 w-12 bg-warning/10 rounded-2xl flex items-center justify-center text-warning shadow-sm border border-warning/10">
                            <Award size={24} />
                         </div>
                         <Badge className="bg-warning text-white text-[8px] font-bold uppercase tracking-tighter">{rec.type}</Badge>
                      </div>
                      <div className="mt-4">
                         <CardTitle className="text-lg font-bold">{rec.title}</CardTitle>
                         <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Issued By: {rec.issuedBy} • {rec.date}</p>
                      </div>
                   </CardHeader>
                   <CardContent className="space-y-6">
                      <p className="text-xs text-slate-500 leading-relaxed font-medium">"{rec.description}"</p>
                      <Button variant="outline" className="w-full h-10 border-slate-100 bg-slate-50 hover:bg-white text-primary text-[10px] font-bold uppercase tracking-widest shadow-sm">Download Digital Certificate</Button>
                   </CardContent>
                </Card>
              ))}
              <div className="border-2 border-dashed border-slate-200 rounded-3xl p-8 flex flex-col items-center justify-center text-center bg-slate-50/50 hover:bg-white transition-all cursor-pointer group">
                 <div className="bg-white p-4 rounded-full border border-slate-100 shadow-sm group-hover:scale-110 transition-transform mb-4">
                    <Plus size={32} className="text-slate-300" />
                 </div>
                 <h4 className="text-sm font-bold text-slate-900">Nomination Entry</h4>
                 <p className="text-xs text-slate-500 max-w-[180px] mt-2 leading-relaxed">Submit evidence for institutional or external recognition.</p>
              </div>
           </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
