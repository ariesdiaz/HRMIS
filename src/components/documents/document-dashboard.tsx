
"use client";

import { DocumentStats } from '@/types/document.types';
import { Card, CardContent } from '@/components/ui-custom/stat-card';
import { Progress } from '@/components/ui/progress';
import { 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  AlertTriangle,
  FileCheck,
  FileX
} from 'lucide-react';

interface DocumentDashboardProps {
  stats: DocumentStats;
}

export function DocumentDashboard({ stats }: DocumentDashboardProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Completion Card */}
        <div className="col-span-1 md:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Verification Progress</p>
              <h3 className="text-3xl font-bold text-slate-900 font-headline">{stats.completionPercentage}%</h3>
            </div>
            <div className="h-12 w-12 rounded-full bg-primary/5 flex items-center justify-center text-primary">
              <FileCheck size={24} />
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold text-slate-500">
              <span>{stats.verified} OF {stats.totalRequired} REQUIRED VERIFIED</span>
              <span>{stats.completionPercentage}%</span>
            </div>
            <Progress value={stats.completionPercentage} className="h-2" />
          </div>
        </div>

        {/* Status Metrics */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
          <div className="p-3 rounded-lg bg-orange-50 text-orange-600">
            <AlertTriangle size={20} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Expiring Soon</p>
            <p className="text-xl font-bold text-slate-900 leading-tight">{stats.expiringSoon}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
          <div className="p-3 rounded-lg bg-purple-50 text-purple-600">
            <Clock size={20} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">For Verification</p>
            <p className="text-xl font-bold text-slate-900 leading-tight">{stats.pendingVerification}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 flex flex-col items-center text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase mb-1">Uploaded</span>
            <span className="text-lg font-bold text-slate-700">{stats.uploaded}</span>
         </div>
         <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 flex flex-col items-center text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase mb-1">Missing</span>
            <span className="text-lg font-bold text-destructive">{stats.missing}</span>
         </div>
         <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 flex flex-col items-center text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase mb-1">Expired</span>
            <span className="text-lg font-bold text-destructive">{stats.expired}</span>
         </div>
         <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 flex flex-col items-center text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase mb-1">Rejected</span>
            <span className="text-lg font-bold text-warning">{stats.rejected}</span>
         </div>
      </div>
    </div>
  );
}
