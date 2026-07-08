
"use client";

import { LeaveStats } from '@/types/leave.types';
import { StatCard } from '@/components/ui-custom/stat-card';
import { 
  CalendarDays, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  History, 
  TrendingDown 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface Props {
  stats: LeaveStats;
}

export function LeaveDashboard({ stats }: Props) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Available Credits" 
          value={stats.availableCredits.toFixed(2)} 
          icon={CalendarDays} 
          variant="primary" 
          description="Consolidated VL/SL Balance"
        />
        <StatCard 
          title="Pending Queue" 
          value={stats.pendingRequests} 
          icon={Clock} 
          variant="warning" 
          description="Awaiting Approval"
        />
        <StatCard 
          title="Approved (YTD)" 
          value={stats.approvedRequests} 
          icon={CheckCircle2} 
          variant="success" 
          description="Processed Applications"
        />
        <StatCard 
          title="Used This Year" 
          value={stats.usedThisYear} 
          icon={TrendingDown} 
          variant="default" 
          description="Total Days Consumed"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <Card className="lg:col-span-2 border-slate-200 shadow-sm">
            <CardHeader className="pb-2">
               <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-400">Monthly Usage Visualization</CardTitle>
            </CardHeader>
            <CardContent className="h-[200px] flex items-center justify-center bg-slate-50/50 border border-dashed rounded-xl m-6">
               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Leave Analytics Chart Placeholder</p>
            </CardContent>
         </Card>
         
         <Card className="border-slate-200 shadow-sm">
            <CardHeader className="pb-2">
               <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-400">Credit Expiration Watch</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
               <div className="space-y-2">
                  <div className="flex justify-between items-end">
                     <span className="text-xs font-bold text-slate-700">FORCED LEAVE (2024)</span>
                     <span className="text-xs font-bold text-orange-600">{stats.expiringSoon} DAYS LEFT</span>
                  </div>
                  <Progress value={20} className="h-1.5" />
                  <p className="text-[10px] text-slate-500 font-medium italic">Mandatory consumption by Dec 31, 2024</p>
               </div>
               
               <div className="pt-4 border-t">
                  <p className="text-[11px] font-medium leading-relaxed text-slate-500">
                     Note: Excess Vacation Leave credits beyond 30 days will be forfeited unless monetized during the active period.
                  </p>
               </div>
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
