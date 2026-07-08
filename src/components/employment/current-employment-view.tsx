
"use client";

import { Appointment } from '@/types/employment.types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Building, 
  Briefcase, 
  FileText, 
  ShieldCheck, 
  MapPin, 
  UserCircle,
  FileSearch,
  Scale
} from 'lucide-react';
import { LookupService } from '@/services/lookup.service';

interface Props {
  appointment: Appointment | null;
}

export function CurrentEmploymentView({ appointment }: Props) {
  if (!appointment) return null;

  const offices = LookupService.getOffices();
  const positions = LookupService.getPositions();
  const office = offices.find(o => o.id === appointment.officeId);
  const position = positions.find(p => p.id === appointment.positionId);

  return (
    <Card className="border-slate-200 shadow-sm overflow-hidden">
      <CardHeader className="bg-slate-50 border-b py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-primary text-white flex items-center justify-center">
              <Briefcase size={20} />
            </div>
            <div>
              <CardTitle className="text-base font-bold">Active Appointment Registry</CardTitle>
              <CardDescription className="text-[10px] uppercase font-bold tracking-tighter">Current Official Assignment Details</CardDescription>
            </div>
          </div>
          <Badge className="bg-success text-[10px] font-bold h-6 px-3">{appointment.status}</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x border-b">
          <div className="p-6 space-y-4">
            <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Organizational Unit</h5>
            <div className="space-y-3">
               <div className="flex items-start gap-3">
                  <Building size={16} className="text-slate-400 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Office</p>
                    <p className="text-sm font-bold text-slate-900">{office?.name || '---'}</p>
                  </div>
               </div>
               <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-slate-400 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Registry Code</p>
                    <p className="text-sm font-bold text-slate-900">{office?.code || '---'}</p>
                  </div>
               </div>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Position & Grade</h5>
            <div className="space-y-3">
               <div className="flex items-start gap-3">
                  <Scale size={16} className="text-slate-400 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Official Title</p>
                    <p className="text-sm font-bold text-slate-900">{position?.title || '---'}</p>
                  </div>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Salary Grade</p>
                    <p className="text-sm font-bold text-primary">SG-{appointment.salaryGrade}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Step</p>
                    <p className="text-sm font-bold text-slate-900">{appointment.step}</p>
                  </div>
               </div>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Plantilla Identifiers</h5>
            <div className="space-y-3">
               <div className="flex items-start gap-3">
                  <FileSearch size={16} className="text-slate-400 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Item Number</p>
                    <p className="text-xs font-code font-bold text-slate-700">{appointment.itemNumber}</p>
                  </div>
               </div>
               <div className="flex items-start gap-3">
                  <ShieldCheck size={16} className="text-slate-400 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Appointment No.</p>
                    <p className="text-xs font-code font-bold text-slate-700">{appointment.appointmentNumber}</p>
                  </div>
               </div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-50/50 grid grid-cols-2 md:grid-cols-4 gap-6">
           <div>
              <p className="text-[9px] font-bold text-slate-400 uppercase">Nature</p>
              <p className="text-xs font-bold text-slate-700">{appointment.natureOfAppointment}</p>
           </div>
           <div>
              <p className="text-[9px] font-bold text-slate-400 uppercase">Appointment Date</p>
              <p className="text-xs font-bold text-slate-700">{appointment.appointmentDate}</p>
           </div>
           <div>
              <p className="text-[9px] font-bold text-slate-400 uppercase">Date Assumed</p>
              <p className="text-xs font-bold text-slate-700">{appointment.dateAssumed}</p>
           </div>
           <div>
              <p className="text-[9px] font-bold text-slate-400 uppercase">Approved By</p>
              <p className="text-xs font-bold text-slate-700">{appointment.approvedBy || 'Regional Director'}</p>
           </div>
        </div>
      </CardContent>
    </Card>
  );
}
