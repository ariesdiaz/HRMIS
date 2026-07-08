
"use client";

import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Appointment, SalaryHistory, Designation } from '@/types/employment.types';
import { Badge } from "@/components/ui/badge";
import { LookupService } from '@/services/lookup.service';
import { cn } from '@/lib/utils';

export function AppointmentHistoryTable({ appointments }: { appointments: Appointment[] }) {
  const offices = LookupService.getOffices();
  const positions = LookupService.getPositions();

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <Table>
        <TableHeader className="bg-slate-50/50">
          <TableRow>
            <TableHead className="text-[10px] font-bold uppercase tracking-wider">Effectivity</TableHead>
            <TableHead className="text-[10px] font-bold uppercase tracking-wider">Position & Office</TableHead>
            <TableHead className="text-[10px] font-bold uppercase tracking-wider">Grade/Step</TableHead>
            <TableHead className="text-[10px] font-bold uppercase tracking-wider">Nature</TableHead>
            <TableHead className="text-[10px] font-bold uppercase tracking-wider text-right">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {appointments.map((appt) => (
            <TableRow key={appt.id} className="hover:bg-slate-50/50 transition-colors">
              <TableCell className="py-4">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-900">{appt.effectiveDate}</span>
                  <span className="text-[9px] text-slate-400 font-bold uppercase">To: {appt.endDate || 'Present'}</span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-700">{positions.find(p => p.id === appt.positionId)?.title}</span>
                  <span className="text-[10px] text-slate-500 font-medium">{offices.find(o => o.id === appt.officeId)?.name}</span>
                </div>
              </TableCell>
              <TableCell>
                <span className="text-xs font-code font-bold text-primary">SG {appt.salaryGrade} / Step {appt.step}</span>
              </TableCell>
              <TableCell>
                <Badge variant="secondary" className="text-[9px] font-bold uppercase bg-slate-100 text-slate-600 border-slate-200">{appt.natureOfAppointment}</Badge>
              </TableCell>
              <TableCell className="text-right">
                <Badge className={cn(
                  "text-[9px] font-bold h-5 uppercase tracking-tighter",
                  appt.status === 'Active' ? 'bg-success' : 'bg-slate-200 text-slate-500'
                )}>{appt.status}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export function SalaryHistoryTable({ salaryHistory }: { salaryHistory: SalaryHistory[] }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <Table>
        <TableHeader className="bg-slate-50/50">
          <TableRow>
            <TableHead className="text-[10px] font-bold uppercase tracking-wider">Date Effective</TableHead>
            <TableHead className="text-[10px] font-bold uppercase tracking-wider">Salary Grade / Step</TableHead>
            <TableHead className="text-[10px] font-bold uppercase tracking-wider">Monthly Amount</TableHead>
            <TableHead className="text-[10px] font-bold uppercase tracking-wider">Reason for Change</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {salaryHistory.map((sal) => (
            <TableRow key={sal.id} className="hover:bg-slate-50/50">
              <TableCell className="text-xs font-bold text-slate-900">{sal.effectiveDate}</TableCell>
              <TableCell className="text-xs font-code font-bold text-slate-600">SG {sal.salaryGrade} - {sal.step}</TableCell>
              <TableCell className="text-xs font-bold text-primary">₱ {sal.amount.toLocaleString()}</TableCell>
              <TableCell>
                <Badge variant="outline" className="text-[9px] font-bold uppercase bg-blue-50 text-blue-700 border-blue-100">
                  {sal.reason.replace(/_/g, ' ')}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export function DesignationHistoryTable({ designations }: { designations: Designation[] }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <Table>
        <TableHeader className="bg-slate-50/50">
          <TableRow>
            <TableHead className="text-[10px] font-bold uppercase tracking-wider">Designation Title</TableHead>
            <TableHead className="text-[10px] font-bold uppercase tracking-wider">Period</TableHead>
            <TableHead className="text-[10px] font-bold uppercase tracking-wider text-right">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {designations.length === 0 ? (
            <TableRow><TableCell colSpan={3} className="text-center py-10 text-slate-400 italic">No designations on record.</TableCell></TableRow>
          ) : (
            designations.map((des) => (
              <TableRow key={des.id}>
                <TableCell className="text-xs font-bold text-slate-900">{des.designationTitle}</TableCell>
                <TableCell className="text-[10px] text-slate-500 font-medium">{des.effectiveDate} to {des.expirationDate || 'Present'}</TableCell>
                <TableCell className="text-right">
                   <Badge className={cn(
                     "text-[9px] font-bold uppercase",
                     des.status === 'Active' ? 'bg-success' : 'bg-slate-200 text-slate-500'
                   )}>{des.status}</Badge>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
