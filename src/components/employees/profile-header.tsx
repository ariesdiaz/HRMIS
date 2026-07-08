
"use client";

import { Employee } from "@/types/employee.types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Printer, Edit, FolderOpen, ShieldCheck, Mail, Phone } from "lucide-react";
import { LookupService } from "@/services/lookup.service";
import { cn } from "@/lib/utils";

interface ProfileHeaderProps {
  employee: Employee;
}

export function ProfileHeader({ employee }: ProfileHeaderProps) {
  const offices = LookupService.getOffices();
  const positions = LookupService.getPositions();
  
  const officeName = offices.find(o => o.id === employee.officeId)?.name;
  const positionTitle = positions.find(p => p.id === employee.positionId)?.title;

  return (
    <div className="relative">
      {/* Cover Background */}
      <div className="h-32 w-full bg-slate-900 rounded-t-2xl overflow-hidden relative">
        <div className="absolute inset-0 opacity-20 bg-[url('https://picsum.photos/seed/pattern/1200/400')] bg-cover bg-center" />
        <div className="absolute top-4 right-6">
          <Badge className="bg-white/10 text-white backdrop-blur-md border-white/20 px-3 py-1">
            <ShieldCheck size={12} className="mr-1.5 text-success" /> Verified 201 Record
          </Badge>
        </div>
      </div>

      {/* Main Header Content */}
      <div className="bg-white rounded-b-2xl shadow-sm border border-t-0 p-6 md:p-8 flex flex-col md:flex-row items-end gap-6">
        <div className="relative -mt-20 shrink-0">
          <Avatar className="h-40 w-40 border-8 border-white shadow-xl rounded-2xl">
            <AvatarImage src={`https://picsum.photos/seed/${employee.id}/200/200`} />
            <AvatarFallback className="text-4xl rounded-2xl">
              {employee.firstName[0]}{employee.lastName[0]}
            </AvatarFallback>
          </Avatar>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
            <Badge className={cn(
              "px-4 py-1 text-[10px] font-bold shadow-lg",
              employee.employmentStatus === 'Active' ? "bg-success" : "bg-destructive"
            )}>
              {employee.employmentStatus}
            </Badge>
          </div>
        </div>

        <div className="flex-1 space-y-2 text-center md:text-left pb-2">
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <h1 className="text-3xl font-bold text-slate-900 font-headline leading-tight">
              {employee.lastName}, {employee.firstName} {employee.middleName}
            </h1>
            <span className="font-code text-slate-400 font-bold bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
              {employee.employeeNumber}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-slate-500">
            <div className="flex items-center gap-1.5">
              <span className="text-primary font-bold">{positionTitle}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span>{officeName}</span>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-4 pt-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
              <Mail size={14} className="text-slate-300" /> user@hr201.gov.ph
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
              <Phone size={14} className="text-slate-300" /> +63 900 000 000
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 pb-2 w-full md:w-auto">
          <Button variant="outline" className="flex-1 md:flex-none border-primary/20 text-primary">
            <Printer size={16} className="mr-2" /> Print PDS
          </Button>
          <Button variant="outline" className="flex-1 md:flex-none">
            <Edit size={16} className="mr-2" /> Edit Record
          </Button>
          <Button className="flex-1 md:flex-none bg-primary">
            <FolderOpen size={16} className="mr-2" /> Digital Folder
          </Button>
        </div>
      </div>
    </div>
  );
}
