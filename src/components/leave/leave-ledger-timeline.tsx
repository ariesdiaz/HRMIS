
"use client";

import { LeaveLedgerEntry } from '@/types/leave.types';
import { cn } from '@/lib/utils';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  History, 
  Calendar,
  AlertCircle
} from 'lucide-react';

export function LeaveLedgerTimeline({ entries }: { entries: LeaveLedgerEntry[] }) {
  return (
    <div className="space-y-4 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-px before:bg-slate-100">
      {entries.map((entry) => (
        <div key={entry.id} className="relative pl-12">
          <div className={cn(
            "absolute left-0 top-0 h-9 w-9 rounded-full border flex items-center justify-center z-10 shadow-sm",
            entry.earned > 0 ? "bg-success/10 text-success border-success/20" : "bg-destructive/10 text-destructive border-destructive/20"
          )}>
            {entry.earned > 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                 <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">{entry.particulars}</span>
                 <span className="text-[10px] text-slate-400 font-bold ml-auto">{entry.date}</span>
              </div>
              <p className="text-[10px] font-bold text-primary uppercase">{entry.leaveType.replace(/_/g, ' ')}</p>
            </div>
            <div className="flex items-center gap-8 px-6 border-l">
               <div className="text-center w-16">
                  <p className="text-[9px] font-bold text-slate-400 uppercase">Change</p>
                  <p className={cn("text-sm font-bold", entry.earned > 0 ? "text-success" : "text-destructive")}>
                     {entry.earned > 0 ? `+${entry.earned}` : `-${entry.used}`}
                  </p>
               </div>
               <div className="text-center w-16">
                  <p className="text-[9px] font-bold text-slate-400 uppercase">Balance</p>
                  <p className="text-sm font-bold text-slate-900">{entry.balance.toFixed(2)}</p>
               </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
