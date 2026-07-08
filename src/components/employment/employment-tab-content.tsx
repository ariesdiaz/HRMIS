
"use client";

import { useState, useEffect } from 'react';
import { EmploymentService } from '@/services/employment.service';
import { 
  EmploymentSummary, 
  Appointment, 
  SalaryHistory, 
  Promotion, 
  Designation, 
  Contract 
} from '@/types/employment.types';
import { EmploymentSummaryCards } from './employment-summary-cards';
import { CurrentEmploymentView } from './current-employment-view';
import { 
  AppointmentHistoryTable, 
  SalaryHistoryTable, 
  DesignationHistoryTable 
} from './employment-history-tables';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  History, 
  ArrowRightLeft, 
  TrendingUp, 
  ClipboardCheck, 
  Wallet, 
  FileBadge 
} from 'lucide-react';

interface Props {
  employeeId: string;
}

export function EmploymentTabContent({ employeeId }: Props) {
  const [summary, setSummary] = useState<EmploymentSummary | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [salaryHistory, setSalaryHistory] = useState<SalaryHistory[]>([]);
  const [designations, setDesignations] = useState<Designation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [sumData, apptData, salData, desData] = await Promise.all([
        EmploymentService.getSummary(employeeId),
        EmploymentService.getAppointments(employeeId),
        EmploymentService.getSalaryHistory(employeeId),
        EmploymentService.getDesignations(employeeId)
      ]);
      setSummary(sumData);
      setAppointments(apptData);
      setSalaryHistory(salData);
      setDesignations(desData);
      setIsLoading(false);
    };
    load();
  }, [employeeId]);

  if (isLoading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="grid grid-cols-4 gap-4"><Skeleton className="h-24 rounded-xl" /><Skeleton className="h-24 rounded-xl" /><Skeleton className="h-24 rounded-xl" /><Skeleton className="h-24 rounded-xl" /></div>
        <Skeleton className="h-64 rounded-xl" />
        <Skeleton className="h-96 rounded-xl" />
      </div>
    );
  }

  if (!summary) return <div>Failed to load employment registry.</div>;

  return (
    <div className="space-y-8 pb-20 animate-in fade-in duration-500">
      <EmploymentSummaryCards summary={summary} />

      <CurrentEmploymentView appointment={summary.currentAppointment} />

      <Card className="border-slate-200 shadow-sm overflow-hidden">
        <Tabs defaultValue="appointments" className="w-full">
          <div className="px-6 border-b bg-slate-50/50">
            <TabsList className="bg-transparent h-14 gap-8">
              <TabsTrigger value="appointments" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 font-bold text-xs h-14 flex items-center gap-2">
                 <ClipboardCheck size={14} /> Appointment History
              </TabsTrigger>
              <TabsTrigger value="salary" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 font-bold text-xs h-14 flex items-center gap-2">
                 <Wallet size={14} /> Salary History
              </TabsTrigger>
              <TabsTrigger value="designations" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 font-bold text-xs h-14 flex items-center gap-2">
                 <FileBadge size={14} /> Designations
              </TabsTrigger>
              <TabsTrigger value="timeline" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 font-bold text-xs h-14 flex items-center gap-2">
                 <History size={14} /> Service Timeline
              </TabsTrigger>
            </TabsList>
          </div>

          <CardContent className="p-6">
            <TabsContent value="appointments" className="mt-0 focus-visible:outline-none">
              <AppointmentHistoryTable appointments={appointments} />
            </TabsContent>
            <TabsContent value="salary" className="mt-0 focus-visible:outline-none">
              <SalaryHistoryTable salaryHistory={salaryHistory} />
            </TabsContent>
            <TabsContent value="designations" className="mt-0 focus-visible:outline-none">
              <DesignationHistoryTable designations={designations} />
            </TabsContent>
            <TabsContent value="timeline" className="mt-0 focus-visible:outline-none">
              <div className="py-12 flex flex-col items-center justify-center text-center bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
                 <History size={48} className="text-slate-200 mb-4" />
                 <h4 className="text-sm font-bold text-slate-900">Interactive Career Timeline coming soon</h4>
                 <p className="text-xs text-slate-500 max-w-xs mt-1">A visual breakdown of career milestones will be available in the next release.</p>
              </div>
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>
    </div>
  );
}
