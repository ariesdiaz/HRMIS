
"use client";

import { WorkflowAction } from '@/types/workflow.types';
import { cn } from '@/lib/utils';
import { 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  PlayCircle, 
  FastForward,
  User,
  Clock
} from 'lucide-react';

interface Props {
  actions: WorkflowAction[];
}

export function WorkflowTimeline({ actions }: Props) {
  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Approve': return <CheckCircle2 className="h-4 w-4" />;
      case 'Reject': return <XCircle className="h-4 w-4" />;
      case 'Return': return <RotateCcw className="h-4 w-4" />;
      case 'Start': return <PlayCircle className="h-4 w-4" />;
      case 'Forward': return <FastForward className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Approve': return 'bg-success text-white border-success';
      case 'Reject': return 'bg-destructive text-white border-destructive';
      case 'Return': return 'bg-orange-500 text-white border-orange-500';
      case 'Start': return 'bg-primary text-white border-primary';
      default: return 'bg-white text-slate-300 border-slate-200';
    }
  };

  return (
    <div className="space-y-6 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-px before:bg-slate-100">
      {actions.map((entry) => (
        <div key={entry.id} className="relative pl-12">
          <div className={cn(
            "absolute left-0 top-0 h-9 w-9 rounded-full border flex items-center justify-center z-10 shadow-sm",
            getActionColor(entry.action)
          )}>
            {getActionIcon(entry.action)}
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div className="flex items-center justify-between gap-4 mb-2">
              <div>
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">{entry.action}</span>
                <span className="text-[10px] text-slate-400 font-bold ml-2">STEP {entry.stepNumber}</span>
              </div>
              <span className="text-[10px] font-medium text-slate-400">{entry.timestamp}</span>
            </div>
            {entry.remarks && <p className="text-xs text-slate-600 italic">"{entry.remarks}"</p>}
            <div className="mt-3 flex items-center gap-3 pt-3 border-t border-slate-100">
               <div className="flex items-center gap-1.5">
                  <User size={12} className="text-slate-400" />
                  <span className="text-[10px] font-bold text-slate-500 uppercase">{entry.username}</span>
               </div>
               <span className="text-slate-200 text-xs">|</span>
               <span className="text-[10px] font-bold text-primary uppercase">{entry.role.replace('_', ' ')}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
