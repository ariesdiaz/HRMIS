
"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/ui-custom/page-header";
import { PerformanceService } from "@/services/performance.service";
import { PerformanceReview, KPI, OKR } from "@/types/performance.types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  LineChart, 
  Target, 
  Zap, 
  TrendingUp, 
  History, 
  Plus, 
  FileText, 
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Clock
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/auth-context";

export default function PerformancePage() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<PerformanceReview[]>([]);
  const [kpis, setKpis] = useState<KPI[]>([]);
  const [okrs, setOkrs] = useState<OKR[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user) return;
      const [revData, kpiData, okrData] = await Promise.all([
        PerformanceService.getReviews(user.id),
        PerformanceService.getKPIs(user.id),
        PerformanceService.getOKRs(user.id)
      ]);
      setReviews(revData);
      setKpis(kpiData);
      setOkrs(okrData);
      setIsLoading(false);
    };
    load();
  }, [user]);

  if (isLoading) return <div className="p-20 text-center animate-pulse font-bold text-slate-400">LOADING SPMS REGISTRY...</div>;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <PageHeader 
        title="Performance Hub" 
        subtitle="Strategic Performance Management System (SPMS) alignment and target tracking."
        actions={
          <div className="flex gap-2">
            <Button variant="outline" className="h-10"><History size={16} className="mr-2" /> Past Cycles</Button>
            <Button className="bg-primary px-6 shadow-lg shadow-primary/20">
              <Plus size={18} className="mr-2" /> New Target Setting
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-success shadow-sm">
          <CardContent className="p-5">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Latest Rating</p>
            <div className="flex items-end justify-between mt-1">
               <h3 className="text-3xl font-bold font-headline text-success">{reviews[0]?.numericalRating || 'N/A'}</h3>
               <Badge className="bg-success text-[10px] uppercase font-bold">{reviews[0]?.adjectiveRating || 'N/A'}</Badge>
            </div>
            <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase">Period: {reviews[0]?.year || '---'}</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-primary shadow-sm">
          <CardContent className="p-5">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Target Achievement</p>
            <h3 className="text-3xl font-bold font-headline mt-1">92%</h3>
            <div className="mt-2 space-y-1">
               <Progress value={92} className="h-1" />
               <p className="text-[9px] font-bold text-primary uppercase">Across 8 Active KPIs</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-400 shadow-sm">
          <CardContent className="p-5">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Next Review Cycle</p>
            <div className="flex items-center gap-3 mt-1">
               <Clock className="text-blue-400 h-6 w-6" />
               <div>
                  <h3 className="text-lg font-bold text-slate-900 leading-none">JAN 2025</h3>
                  <p className="text-[9px] font-bold text-slate-400 uppercase mt-1">Institutional Schedule</p>
               </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-accent shadow-sm">
          <CardContent className="p-5">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Recognition Count</p>
            <div className="flex items-center justify-between mt-1">
               <h3 className="text-3xl font-bold font-headline">04</h3>
               <Badge variant="outline" className="text-accent border-accent/20">Institutional Awards</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="targets" className="w-full">
        <div className="bg-white p-1 rounded-xl border shadow-sm mb-8 overflow-x-auto no-scrollbar">
          <TabsList className="bg-transparent h-12 gap-1 px-1">
            <TabsTrigger value="targets" className="data-[state=active]:bg-primary data-[state=active]:text-white h-10 px-6 rounded-lg font-bold transition-all text-xs flex items-center gap-2">
              <Target size={14} /> My Targets (IPCR)
            </TabsTrigger>
            <TabsTrigger value="reviews" className="data-[state=active]:bg-primary data-[state=active]:text-white h-10 px-6 rounded-lg font-bold transition-all text-xs flex items-center gap-2">
              <FileText size={14} /> Performance Reviews
            </TabsTrigger>
            <TabsTrigger value="competencies" className="data-[state=active]:bg-primary data-[state=active]:text-white h-10 px-6 rounded-lg font-bold transition-all text-xs flex items-center gap-2">
              <TrendingUp size={14} /> Competency Matrix
            </TabsTrigger>
            <TabsTrigger value="development" className="data-[state=active]:bg-primary data-[state=active]:text-white h-10 px-6 rounded-lg font-bold transition-all text-xs flex items-center gap-2">
              <Zap size={14} /> Development Path (IDP)
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="targets" className="space-y-8 focus-visible:outline-none">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between px-2">
                 <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest">Individual Performance Commitments</h4>
                 <Badge variant="secondary" className="bg-slate-50 border border-slate-200 text-slate-500 font-bold uppercase tracking-tighter">Cycle 2, 2024</Badge>
              </div>
              <div className="space-y-4">
                {kpis.map(kpi => (
                  <Card key={kpi.id} className="hover:shadow-md transition-all group overflow-hidden border-slate-200">
                    <div className="h-1 bg-primary/10 group-hover:bg-primary transition-colors" />
                    <CardContent className="p-6">
                       <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                          <div className="space-y-1 flex-1">
                             <div className="flex items-center gap-3">
                                <h5 className="text-sm font-bold text-slate-900">{kpi.name}</h5>
                                <Badge variant="outline" className="text-[8px] h-4 font-bold border-slate-100 bg-slate-50 uppercase tracking-tighter">Weight: {kpi.weight}%</Badge>
                             </div>
                             <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase mt-1">
                                <span>Target: {kpi.target}</span>
                                <span className="text-slate-200">|</span>
                                <span>Actual: {kpi.actual}</span>
                             </div>
                          </div>
                          <div className="flex items-center gap-8 min-w-[200px]">
                             <div className="flex-1 space-y-2">
                                <div className="flex justify-between text-[9px] font-bold">
                                   <span className="text-slate-400">COMPLETION</span>
                                   <span className="text-primary">{kpi.achievementPercentage}%</span>
                                </div>
                                <Progress value={kpi.achievementPercentage} className="h-1.5" />
                             </div>
                             <div className="shrink-0 text-center">
                                <Badge className={kpi.status === 'Completed' ? 'bg-success' : 'bg-warning'}>
                                   {kpi.status.replace(/_/g, ' ')}
                                </Badge>
                             </div>
                          </div>
                       </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="space-y-6">
               <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest px-2">Key Strategic Objectives</h4>
               {okrs.map(okr => (
                 <Card key={okr.id} className="bg-primary text-white border-none shadow-lg shadow-primary/20 overflow-hidden">
                    <div className="p-6 space-y-6">
                       <div className="flex items-start gap-4">
                          <div className="h-10 w-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/20">
                             <Target size={24} className="text-white" />
                          </div>
                          <div className="space-y-1">
                             <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Division Objective</p>
                             <h5 className="text-sm font-bold leading-snug">{okr.objective}</h5>
                          </div>
                       </div>
                       
                       <div className="space-y-4 pt-4 border-t border-white/10">
                          {okr.keyResults.map(kr => (
                            <div key={kr.id} className="space-y-2">
                               <div className="flex justify-between text-[10px] font-bold">
                                  <span className="text-white/70">{kr.description}</span>
                                  <span>{Math.round((kr.current / kr.target) * 100)}%</span>
                               </div>
                               <Progress value={(kr.current / kr.target) * 100} className="h-1 bg-white/10" />
                            </div>
                          ))}
                       </div>

                       <div className="pt-4 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                             <ShieldCheck size={14} className="text-white/60" />
                             <span className="text-[9px] font-bold uppercase tracking-widest text-white/60">PRIME-HRM ALIGNED</span>
                          </div>
                          <Button size="sm" variant="outline" className="bg-transparent border-white/20 hover:bg-white/10 text-white text-[10px] font-bold uppercase h-8">View Map</Button>
                       </div>
                    </div>
                 </Card>
               ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="reviews" className="focus-visible:outline-none">
           <Card className="border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b bg-slate-50/50 flex justify-between items-center">
                 <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Chronological Review History</span>
                 <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold text-primary uppercase">Print Full Summary</Button>
              </div>
              <div className="divide-y">
                 {reviews.map(rev => (
                   <div key={rev.id} className="p-6 hover:bg-slate-50/50 transition-colors cursor-default">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                         <div className="flex items-start gap-4">
                            <div className="h-12 w-12 rounded-2xl bg-white border shadow-sm flex flex-col items-center justify-center">
                               <span className="text-[9px] font-bold text-slate-400 uppercase">Year</span>
                               <span className="text-sm font-bold text-slate-900 font-code">{rev.year}</span>
                            </div>
                            <div>
                               <div className="flex items-center gap-3">
                                  <h5 className="text-sm font-bold text-slate-900">{rev.period} Evaluation</h5>
                                  <Badge className="bg-success text-[9px] h-5 font-bold uppercase">{rev.adjectiveRating}</Badge>
                               </div>
                               <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Reviewer: {rev.reviewerName} • Finalized: {rev.lastUpdated}</p>
                               <p className="text-xs text-slate-600 italic mt-3 border-l-2 border-slate-100 pl-3">"{rev.comments}"</p>
                            </div>
                         </div>
                         <div className="flex items-center gap-3">
                            <Button variant="outline" size="sm" className="h-9 px-4 text-xs font-bold border-slate-200 shadow-sm"><FileText size={14} className="mr-2" /> View Form</Button>
                            <Button variant="outline" size="sm" className="h-9 px-4 text-xs font-bold border-slate-200 shadow-sm"><ArrowUpRight size={14} className="mr-2" /> Gap Analysis</Button>
                         </div>
                      </div>
                   </div>
                 ))}
              </div>
           </Card>
        </TabsContent>

        <TabsContent value="competencies" className="focus-visible:outline-none">
           <Card className="border-slate-200 shadow-lg min-h-[500px]">
              <CardContent className="p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
                <div className="bg-primary/5 p-8 rounded-3xl mb-8 text-primary shadow-inner animate-pulse">
                  <TrendingUp size={64} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 font-headline">Institutional Competency Matrix</h3>
                <p className="text-slate-500 max-w-sm mt-3 leading-relaxed font-medium text-sm">
                  Interactive radar visualizations of behavioral and technical competencies will be available after the next evaluation cycle synchronization.
                </p>
                <div className="mt-10 flex gap-4">
                  <Button variant="outline" className="border-primary/20 text-primary h-11 px-8 font-bold">
                    Print Skills Inventory
                  </Button>
                  <Button className="bg-primary h-11 px-10 shadow-lg shadow-primary/20 font-bold">
                    Update Competency Self-Assessment
                  </Button>
                </div>
              </CardContent>
           </Card>
        </TabsContent>

        <TabsContent value="development" className="focus-visible:outline-none">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="border-slate-200 shadow-sm overflow-hidden">
                 <CardHeader className="bg-slate-50/50 border-b py-4">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-500">Active Mentorship Program</CardTitle>
                 </CardHeader>
                 <CardContent className="p-8 text-center space-y-4">
                    <div className="h-16 w-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                       <Plus size={32} />
                    </div>
                    <p className="text-xs text-slate-400 font-bold uppercase">No active mentor assigned</p>
                    <Button variant="link" className="text-xs font-bold text-primary uppercase">Request Mentorship</Button>
                 </CardContent>
              </Card>
              <Card className="bg-slate-900 text-white shadow-xl overflow-hidden">
                 <div className="p-8 space-y-6">
                    <div className="flex items-center gap-3">
                       <div className="bg-accent h-8 w-8 rounded-lg flex items-center justify-center">
                          <TrendingUp size={16} />
                       </div>
                       <h5 className="font-bold text-sm uppercase tracking-widest">Promotion Readiness</h5>
                    </div>
                    <div className="space-y-1">
                       <div className="flex justify-between text-[10px] font-bold">
                          <span className="text-white/50">READINESS TO LGOO VII</span>
                          <span className="text-accent">Ready in 1.5 Years</span>
                       </div>
                       <Progress value={65} className="h-1.5 bg-white/10" />
                    </div>
                    <p className="text-[11px] leading-relaxed text-white/60 font-medium">
                       Based on current IPCR trends and competency gap analysis, you are <strong>65% compliant</strong> for the next leadership tier. Complete the mandatory 40 hours of Management training to increase readiness.
                    </p>
                    <Button className="w-full bg-accent hover:bg-accent/90 text-white font-bold h-10 shadow-lg shadow-accent/20">View Career Path Roadmap</Button>
                 </div>
              </Card>
           </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
