"use client";

import { BenefitsSummary, GovernmentBenefit } from '@/types/benefit.types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, Database, Wallet, AlertCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface Props {
  summary: BenefitsSummary;
  benefits: GovernmentBenefit[];
}

export function BenefitsSummaryPanel({ summary, benefits }: Props) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-primary text-white shadow-lg overflow-hidden border-none">
          <div className="h-1 bg-white/20 w-full" />
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
               <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Registry Health</p>
               <ShieldCheck size={18} className="opacity-60" />
            </div>
            <h3 className="text-3xl font-bold font-headline">{summary.completionRate}%</h3>
            <p className="text-[10px] font-bold mt-2 uppercase">Documentation Rate</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-success shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Memberships</p>
               <Database size={18} className="text-success" />
            </div>
            <h3 className="text-3xl font-bold text-slate-900 font-headline">{summary.activeProviders} / 5</h3>
            <p className="text-[10px] font-bold text-slate-500 mt-2 uppercase tracking-tighter">Statutory Enrollment</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500 shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Current Month Share</p>
               <Wallet size={18} className="text-blue-500" />
            </div>
            <h3 className="text-3xl font-bold text-slate-900 font-headline">₱ {summary.totalContributionsMonth.toLocaleString()}</h3>
            <p className="text-[10px] font-bold text-slate-500 mt-2 uppercase tracking-tighter">Total Contributions</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {benefits.map(b => (
            <div key={b.id} className="p-5 bg-white border rounded-2xl shadow-sm space-y-4 hover:shadow-md transition-shadow cursor-default group">
               <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                     <div className="h-10 w-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-colors">
                        <span className="font-bold text-xs">{b.provider[0]}</span>
                     </div>
                     <div>
                        <p className="text-[9px] font-bold text-slate-400 uppercase">{b.provider} Registry</p>
                        <p className="text-sm font-bold text-slate-900 font-code">{b.membershipNumber}</p>
                     </div>
                  </div>
                  <Badge className="bg-success text-[8px] uppercase font-bold h-4">{b.status}</Badge>
               </div>
               <div className="pt-4 border-t flex justify-between items-center text-[10px] font-bold text-slate-400">
                  <span>Enrolled: {b.enrollmentDate}</span>
                  <span className="uppercase tracking-widest text-primary cursor-pointer hover:underline">Verify Identity</span>
               </div>
            </div>
          ))}
        </div>

        <Card className="border-slate-200 shadow-sm">
           <CardHeader className="bg-slate-50/50 border-b py-3 px-6">
              <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-500">Identity Audit</CardTitle>
           </CardHeader>
           <CardContent className="p-6">
              <div className="bg-warning/5 border border-warning/10 p-4 rounded-xl space-y-3">
                 <div className="flex items-center gap-2 text-warning">
                    <AlertCircle size={16} />
                    <span className="text-xs font-bold uppercase tracking-widest">Compliance Notice</span>
                 </div>
                 <p className="text-[11px] font-medium leading-relaxed text-slate-600">
                    Your <strong>PhilSys (National ID)</strong> data is not yet synchronized with the agency masterfile. Please upload a digital scan to complete the benefits registry.
                 </p>
                 <Progress value={80} className="h-1 bg-warning/20" />
              </div>
           </CardContent>
        </Card>
      </div>
    </div>
  );
}
