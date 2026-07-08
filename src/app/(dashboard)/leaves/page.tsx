
"use client";

import { useState, useEffect } from 'react';
import { PageHeader } from "@/components/ui-custom/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LeaveService } from "@/services/leave.service";
import { BenefitService } from "@/services/benefit.service";
import { LeaveStats, LeaveCredit, LeaveRequest, LeaveLedgerEntry } from "@/types/leave.types";
import { GovernmentBenefit, ContributionRecord, BenefitsSummary } from "@/types/benefit.types";
import { LeaveDashboard } from "@/components/leave/leave-dashboard";
import { LeaveCreditsTable } from "@/components/leave/leave-credits-table";
import { LeaveLedgerTimeline } from "@/components/leave/leave-ledger-timeline";
import { BenefitsSummaryPanel } from "@/components/benefits/benefits-summary";
import { 
  CalendarDays, 
  Wallet, 
  History, 
  ShieldCheck, 
  Plus, 
  Filter, 
  Download,
  Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/contexts/auth-context";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function LeaveBenefitsPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<LeaveStats | null>(null);
  const [credits, setCredits] = useState<LeaveCredit[]>([]);
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [ledger, setLedger] = useState<LeaveLedgerEntry[]>([]);
  const [benefits, setBenefits] = useState<GovernmentBenefit[]>([]);
  const [benefitSummary, setBenefitSummary] = useState<BenefitsSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user) return;
      const [s, c, r, l, b, bs] = await Promise.all([
        LeaveService.getStats(user.id),
        LeaveService.getCredits(user.id),
        LeaveService.getRequests(user.id),
        LeaveService.getLedger(user.id),
        BenefitService.getByEmployee(user.id),
        BenefitService.getSummary(user.id)
      ]);
      setStats(s);
      setCredits(c);
      setRequests(r);
      setLedger(l);
      setBenefits(b);
      setBenefitSummary(bs);
      setIsLoading(false);
    };
    load();
  }, [user]);

  if (isLoading || !stats || !benefitSummary) {
    return <div className="p-20 text-center text-slate-400 font-bold animate-pulse uppercase tracking-[0.2em]">Synchronizing Registry...</div>;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader 
        title="Leave & Benefits Command" 
        subtitle="Automated leave tracking and institutional benefits management."
        actions={
          <div className="flex gap-2">
            <Button variant="outline" className="h-10 border-slate-200"><Download size={16} className="mr-2" /> Export Ledger</Button>
            <Button className="bg-primary px-6 shadow-lg shadow-primary/20">
              <Plus size={18} className="mr-2" /> Apply for Leave
            </Button>
          </div>
        }
      />

      <Tabs defaultValue="dashboard" className="w-full">
        <div className="bg-white p-1 rounded-xl shadow-sm border mb-8 overflow-x-auto no-scrollbar">
          <TabsList className="bg-transparent h-12 gap-1 px-1">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-primary data-[state=active]:text-white h-10 px-6 rounded-lg font-bold transition-all text-xs flex items-center gap-2">
              <CalendarDays size={14} /> My Dashboard
            </TabsTrigger>
            <TabsTrigger value="credits" className="data-[state=active]:bg-primary data-[state=active]:text-white h-10 px-6 rounded-lg font-bold transition-all text-xs flex items-center gap-2">
              <History size={14} /> Credits & Ledger
            </TabsTrigger>
            <TabsTrigger value="requests" className="data-[state=active]:bg-primary data-[state=active]:text-white h-10 px-6 rounded-lg font-bold transition-all text-xs flex items-center gap-2">
              <Plus size={14} /> Leave Requests
            </TabsTrigger>
            <TabsTrigger value="benefits" className="data-[state=active]:bg-primary data-[state=active]:text-white h-10 px-6 rounded-lg font-bold transition-all text-xs flex items-center gap-2">
              <ShieldCheck size={14} /> Govt. Benefits
            </TabsTrigger>
            <TabsTrigger value="contributions" className="data-[state=active]:bg-primary data-[state=active]:text-white h-10 px-6 rounded-lg font-bold transition-all text-xs flex items-center gap-2">
              <Wallet size={14} /> Contributions
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="dashboard" className="mt-0 focus-visible:outline-none">
          <LeaveDashboard stats={stats} />
        </TabsContent>

        <TabsContent value="credits" className="mt-0 focus-visible:outline-none space-y-8">
          <LeaveCreditsTable credits={credits} />
          
          <div className="space-y-4">
             <div className="flex items-center justify-between px-2">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest">Chronological Service Ledger</h4>
                <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold text-primary uppercase">View Full History</Button>
             </div>
             <LeaveLedgerTimeline entries={ledger} />
          </div>
        </TabsContent>

        <TabsContent value="requests" className="mt-0 focus-visible:outline-none">
          <div className="bg-white p-1 rounded-xl border shadow-sm">
             <div className="p-4 border-b flex justify-between items-center bg-slate-50/50">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Applications ({requests.length})</span>
                <Button variant="outline" size="sm" className="h-8 border-slate-200"><Filter size={14} className="mr-2" /> Filter</Button>
             </div>
             <div className="divide-y">
                {requests.map(req => (
                  <div key={req.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                     <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-start gap-4">
                           <div className="h-10 w-10 rounded-xl bg-primary/5 text-primary flex items-center justify-center border border-primary/10">
                              <CalendarDays size={20} />
                           </div>
                           <div>
                              <div className="flex items-center gap-3">
                                 <h4 className="text-sm font-bold text-slate-900">{req.leaveType.replace(/_/g, ' ')}</h4>
                                 <Badge className={cn(
                                   "text-[9px] uppercase font-bold px-2",
                                   req.status === 'Approved' ? "bg-success" : req.status === 'Pending' ? "bg-warning" : "bg-destructive"
                                 )}>{req.status}</Badge>
                              </div>
                              <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Period: {req.startDate} to {req.endDate} • {req.durationDays} Day(s)</p>
                           </div>
                        </div>
                        <div className="flex items-center gap-3">
                           <Button variant="outline" size="sm" className="h-9 px-4 text-xs font-bold border-slate-200">Record View</Button>
                           <Button variant="outline" size="sm" className="h-9 px-4 text-xs font-bold border-slate-200">Cancel Request</Button>
                        </div>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        </TabsContent>

        <TabsContent value="benefits" className="mt-0 focus-visible:outline-none">
          <BenefitsSummaryPanel summary={benefitSummary} benefits={benefits} />
        </TabsContent>

        <TabsContent value="contributions" className="mt-0 focus-visible:outline-none">
           <Card className="border-slate-200 shadow-lg min-h-[500px]">
              <CardContent className="p-20 text-center flex flex-col items-center justify-center">
                <div className="bg-primary/5 p-8 rounded-3xl mb-6 text-primary border border-primary/10 shadow-inner">
                  <Wallet size={64} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 font-headline">Contribution Ledger Explorer</h3>
                <p className="text-slate-500 max-w-sm mt-3 leading-relaxed font-medium text-sm">
                  The automated contribution reconciliation engine is currently synchronizing with national provider APIs. 
                </p>
                <div className="mt-10 flex gap-4">
                  <Button variant="outline" className="border-primary/20 text-primary h-11 px-8 font-bold">
                    <History size={16} className="mr-2" /> Past Cycles
                  </Button>
                  <Button className="bg-primary h-11 px-10 shadow-lg shadow-primary/20 font-bold">
                    Generate Monthly Report
                  </Button>
                </div>
              </CardContent>
           </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
