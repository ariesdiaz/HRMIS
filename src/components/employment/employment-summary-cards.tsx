
"use client";

import { EmploymentSummary } from '@/types/employment.types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Briefcase, 
  Calendar, 
  Award, 
  Building, 
  Clock, 
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { LookupService } from '@/services/lookup.service';

interface Props {
  summary: EmploymentSummary;
}

export function EmploymentSummaryCards({ summary }: Props) {
  const offices = LookupService.getOffices();
  const positions = LookupService.getPositions();
  const currentOffice = offices.find(o => o.id === summary.currentAppointment?.officeId)?.code;
  const currentPos = positions.find(p => p.id === summary.currentAppointment?.positionId)?.title;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="border-l-4 border-l-primary shadow-sm">
        <CardContent className="p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Current Position</p>
          <h4 className="text-sm font-bold text-slate-900 mt-1 line-clamp-1">{currentPos || '---'}</h4>
          <div className="mt-2 flex items-center gap-2">
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 text-[9px] font-bold">
              SG-{summary.currentAppointment?.salaryGrade || '0'}
            </Badge>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">{currentOffice}</span>
          </div>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-success shadow-sm">
        <CardContent className="p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Years of Service</p>
          <div className="flex items-end gap-2 mt-1">
            <h4 className="text-2xl font-bold text-slate-900 font-headline">{summary.totalYearsOfService}</h4>
            <span className="text-xs font-bold text-slate-500 mb-1">YEARS</span>
          </div>
          <p className="text-[9px] font-bold text-slate-400 uppercase mt-1">Hired: {summary.originalHireDate}</p>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-warning shadow-sm">
        <CardContent className="p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Next Step Increment</p>
          <div className="flex items-center gap-2 mt-1">
             <Clock size={16} className="text-warning" />
             <h4 className="text-sm font-bold text-slate-900">{summary.nextStepIncrementDate || 'N/A'}</h4>
          </div>
          <p className="text-[9px] font-bold text-slate-400 uppercase mt-1">Step {summary.currentAppointment?.step || 1} of 8</p>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-destructive shadow-sm">
        <CardContent className="p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Retirement Target</p>
          <div className="flex items-center gap-2 mt-1">
             <Calendar size={16} className="text-destructive" />
             <h4 className="text-sm font-bold text-slate-900">{summary.retirementDate}</h4>
          </div>
          <p className="text-[9px] font-bold text-slate-400 uppercase mt-1">Compulsory at Age 65</p>
        </CardContent>
      </Card>
    </div>
  );
}
