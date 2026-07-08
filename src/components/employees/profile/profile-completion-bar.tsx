
"use client";

import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProfileCompletionBarProps {
  percentage: number;
}

export function ProfileCompletionBar({ percentage }: ProfileCompletionBarProps) {
  const isComplete = percentage === 100;
  
  return (
    <div className="bg-white p-6 rounded-xl border shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={cn(
            "p-2 rounded-lg",
            isComplete ? "bg-success/10 text-success" : "bg-primary/5 text-primary"
          )}>
            {isComplete ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900">Profile Completion</h4>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Master Record Integrity Score</p>
          </div>
        </div>
        <Badge variant={isComplete ? "default" : "secondary"} className={cn(
          "font-code text-sm font-bold h-7 px-4",
          isComplete ? "bg-success" : "bg-primary text-white"
        )}>
          {percentage}%
        </Badge>
      </div>

      <div className="space-y-1.5">
        <Progress value={percentage} className="h-2" />
        <div className="flex justify-between items-center text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
          <span>Minimum Compliance Threshold: 80%</span>
          <span>{percentage < 80 ? 'Attention Required' : 'Compliant'}</span>
        </div>
      </div>
    </div>
  );
}
