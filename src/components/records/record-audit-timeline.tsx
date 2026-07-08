
"use client";

import { AuditEntry } from '@/types/record.types';
import { cn } from '@/lib/utils';
import { 
  PlusCircle, 
  CheckCircle2, 
  Eye, 
  FileEdit, 
  Archive, 
  RotateCcw,
  Printer,
  History
} from 'lucide-react';

interface TimelineProps {
  entries: AuditEntry[];
}

export function RecordAuditTimeline({ entries }: TimelineProps) {
  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Created': return <PlusCircle className="h-4 w-4" />;
      case 'Uploaded': return <PlusCircle className="h-4 w-4" />;
      case 'Verified': return <CheckCircle2 className="h-4 w-4" />;
      case 'Viewed': return <Eye className="h-4 w-4" />;
      case 'Updated': return <FileEdit className="h-4 w-4" />;
      case 'Replaced': return <RotateCcw className="h-4 w-4" />;
      case 'Archived': return <Archive className="h-4 w-4" />;
      case 'Printed': return <Printer className="h-4 w-4" />;
      default: return <History className="h-4 w-4" />;
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Verified': return 'bg-success text-white border-success';
      case 'Archived': return 'bg-slate-900 text-white border-slate-900';
      case 'Replaced': return 'bg-warning text-white border-warning';
      default: return 'bg-white text-slate-400 border-slate-200';
    }
  };

  return (
    <div className="space-y-6 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-px before:bg-slate-100">
      {entries.map((entry, i) => (
        <div key={entry.id} className="relative pl-12">
          <div className={cn(
            "absolute left-0 top-0 h-9 w-9 rounded-full border flex items-center justify-center z-10 shadow-sm",
            getActionColor(entry.action)
          )}>
            {getActionIcon(entry.action)}
          </div>
          <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
            <div className="flex items-center justify-between gap-4 mb-2">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">{entry.action}</span>
              <span className="text-[10px] font-medium text-slate-400">{entry.dateTime}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{entry.remarks}</p>
            {(entry.oldValue || entry.newValue) && (
              <div className="mt-3 grid grid-cols-2 gap-4 pt-3 border-t border-slate-100">
                {entry.oldValue && (
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase block mb-1">Old Value</span>
                    <span className="text-[10px] text-slate-500 line-through truncate block">{entry.oldValue}</span>
                  </div>
                )}
                {entry.newValue && (
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase block mb-1">New Value</span>
                    <span className="text-[10px] text-primary font-bold truncate block">{entry.newValue}</span>
                  </div>
                )}
              </div>
            )}
            <div className="mt-2 flex items-center gap-2">
              <span className="text-[9px] font-bold text-slate-400">USER: {entry.username}</span>
              <span className="text-slate-200">•</span>
              <span className="text-[9px] font-bold text-slate-400 uppercase">{entry.module}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
