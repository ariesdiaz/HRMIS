
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { 
  FileText, 
  BarChart3, 
  CheckCircle2, 
  Clock,
  ArrowUpRight,
  TrendingUp,
  ShieldAlert
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

export function ReportStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="border-l-4 border-l-primary shadow-sm overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Reports (YTD)</p>
               <h3 className="text-3xl font-bold text-slate-900 font-headline">1,842</h3>
            </div>
            <div className="p-3 bg-primary/5 rounded-xl text-primary">
               <BarChart3 size={20} />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
             <span className="text-[10px] font-bold flex items-center px-1.5 py-0.5 rounded bg-success/10 text-success">
                <TrendingUp size={10} className="mr-1" /> +12%
             </span>
             <p className="text-[9px] text-slate-400 font-bold uppercase">vs last cycle</p>
          </div>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-success shadow-sm overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Statutory Forms</p>
               <h3 className="text-3xl font-bold text-slate-900 font-headline">456</h3>
            </div>
            <div className="p-3 bg-success/5 rounded-xl text-success">
               <CheckCircle2 size={20} />
            </div>
          </div>
          <div className="mt-4 space-y-1.5">
             <div className="flex justify-between text-[9px] font-bold text-slate-400 uppercase">
                <span>Verification Rate</span>
                <span>100%</span>
             </div>
             <Progress value={100} className="h-1 bg-slate-100" />
          </div>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-warning shadow-sm overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Scheduled Tasks</p>
               <h3 className="text-3xl font-bold text-slate-900 font-headline">08</h3>
            </div>
            <div className="p-3 bg-warning/5 rounded-xl text-warning">
               <Clock size={20} />
            </div>
          </div>
          <p className="text-[10px] text-slate-500 font-medium mt-4">Next: Monthly Personnel Audit</p>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-destructive shadow-sm overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Audit Redlines</p>
               <h3 className="text-3xl font-bold text-destructive font-headline">14</h3>
            </div>
            <div className="p-3 bg-destructive/5 rounded-xl text-destructive">
               <ShieldAlert size={20} />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
             <span className="text-[10px] font-bold text-primary uppercase cursor-pointer hover:underline">Review Flagged Data</span>
             <ArrowUpRight size={12} className="text-slate-300" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
