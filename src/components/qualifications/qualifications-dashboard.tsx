
"use client";

import { QualificationsSummary } from '@/types/qualifications.types';
import { Card, CardContent } from '@/components/ui/card';
import { 
  GraduationCap, 
  Award, 
  Clock, 
  ShieldCheck, 
  BrainCircuit,
  FileBadge
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Props {
  summary: QualificationsSummary;
}

export function QualificationsDashboard({ summary }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="border-l-4 border-l-primary shadow-sm">
        <CardContent className="p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Highest Attainment</p>
          <h4 className="text-sm font-bold text-slate-900 mt-1 line-clamp-1">{summary.highestEducation}</h4>
          <div className="mt-2 flex items-center gap-2">
            <GraduationCap size={14} className="text-primary" />
            <span className="text-[9px] font-bold text-slate-500 uppercase">Masterfile Verified</span>
          </div>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-success shadow-sm">
        <CardContent className="p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Training Ledger</p>
          <div className="flex items-end gap-2 mt-1">
            <h4 className="text-2xl font-bold text-slate-900 font-headline">{summary.totalTrainingHours}</h4>
            <span className="text-xs font-bold text-slate-500 mb-1">HOURS</span>
          </div>
          <p className="text-[9px] font-bold text-slate-400 uppercase mt-1">{summary.totalTrainings} SEMINARS COMPLETED</p>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-orange-500 shadow-sm">
        <CardContent className="p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Credentials</p>
          <div className="flex items-center gap-2 mt-1">
             <ShieldCheck size={16} className="text-orange-500" />
             <h4 className="text-sm font-bold text-slate-900">{summary.activeLicenses} Active Licenses</h4>
          </div>
          <p className="text-[9px] font-bold text-slate-400 uppercase mt-1">CSC & PRC ELIGIBILITY</p>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-blue-400 shadow-sm">
        <CardContent className="p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Skill Inventory</p>
          <div className="flex items-center gap-2 mt-1">
             <BrainCircuit size={16} className="text-blue-400" />
             <h4 className="text-sm font-bold text-slate-900">{summary.totalSkills} Core Competencies</h4>
          </div>
          <p className="text-[9px] font-bold text-slate-400 uppercase mt-1">Mapped to SPMS Standards</p>
        </CardContent>
      </Card>
    </div>
  );
}
