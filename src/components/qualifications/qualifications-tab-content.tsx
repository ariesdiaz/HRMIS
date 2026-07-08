
"use client";

import { useState, useEffect } from 'react';
import { QualificationsService } from '@/services/qualifications.service';
import { 
  Education, 
  Eligibility, 
  ProfessionalLicense, 
  Training, 
  QualificationsSummary 
} from '@/types/qualifications.types';
import { QualificationsDashboard } from './qualifications-dashboard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  GraduationCap, 
  ShieldCheck, 
  FileBadge, 
  Clock, 
  BrainCircuit, 
  Languages,
  Plus,
  Printer,
  History
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface Props {
  employeeId: string;
}

export function QualificationsTabContent({ employeeId }: Props) {
  const [summary, setSummary] = useState<QualificationsSummary | null>(null);
  const [education, setEducation] = useState<Education[]>([]);
  const [eligibility, setEligibility] = useState<Eligibility[]>([]);
  const [licenses, setLicenses] = useState<ProfessionalLicense[]>([]);
  const [trainings, setTrainings] = useState<Training[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [sum, edu, elig, lic, tr] = await Promise.all([
        QualificationsService.getSummary(employeeId),
        QualificationsService.getEducation(employeeId),
        QualificationsService.getEligibility(employeeId),
        QualificationsService.getLicenses(employeeId),
        QualificationsService.getTrainings(employeeId)
      ]);
      setSummary(sum);
      setEducation(edu);
      setEligibility(elig);
      setLicenses(lic);
      setTrainings(tr);
      setIsLoading(false);
    };
    load();
  }, [employeeId]);

  if (isLoading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="grid grid-cols-4 gap-4"><Skeleton className="h-24 rounded-xl" /><Skeleton className="h-24 rounded-xl" /><Skeleton className="h-24 rounded-xl" /><Skeleton className="h-24 rounded-xl" /></div>
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20 animate-in fade-in duration-500">
      {summary && <QualificationsDashboard summary={summary} />}

      <Card className="border-slate-200 shadow-sm overflow-hidden">
        <Tabs defaultValue="education" className="w-full">
          <div className="px-6 border-b bg-slate-50/50">
            <TabsList className="bg-transparent h-14 gap-8">
              <TabsTrigger value="education" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 font-bold text-xs h-14 flex items-center gap-2">
                 <GraduationCap size={14} /> Education
              </TabsTrigger>
              <TabsTrigger value="eligibility" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 font-bold text-xs h-14 flex items-center gap-2">
                 <ShieldCheck size={14} /> Eligibility
              </TabsTrigger>
              <TabsTrigger value="licenses" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 font-bold text-xs h-14 flex items-center gap-2">
                 <FileBadge size={14} /> Licenses
              </TabsTrigger>
              <TabsTrigger value="training" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 font-bold text-xs h-14 flex items-center gap-2">
                 <Clock size={14} /> Training
              </TabsTrigger>
              <TabsTrigger value="skills" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 font-bold text-xs h-14 flex items-center gap-2">
                 <BrainCircuit size={14} /> Skills
              </TabsTrigger>
            </TabsList>
          </div>

          <CardContent className="p-6">
            {/* Education Content */}
            <TabsContent value="education" className="mt-0 focus-visible:outline-none">
              <div className="flex justify-between items-center mb-6">
                 <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Academic History</h4>
                 <Button size="sm" className="h-8 bg-primary"><Plus size={14} className="mr-2" /> Add Degree</Button>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {education.map(ed => (
                  <div key={ed.id} className="p-4 bg-white border rounded-xl shadow-sm flex items-start justify-between">
                     <div className="flex gap-4">
                        <div className="h-10 w-10 bg-primary/5 rounded-lg flex items-center justify-center text-primary">
                           <GraduationCap size={20} />
                        </div>
                        <div>
                           <p className="text-sm font-bold text-slate-900">{ed.degree} in {ed.course}</p>
                           <p className="text-xs text-slate-500 font-medium">{ed.schoolName}</p>
                           <div className="mt-2 flex items-center gap-3">
                              <Badge variant="outline" className="text-[9px] font-bold uppercase">{ed.level.replace('_', ' ')}</Badge>
                              <span className="text-[10px] text-slate-400 font-bold uppercase">{ed.fromDate} - {ed.toDate}</span>
                           </div>
                        </div>
                     </div>
                     <Badge className="bg-success text-[10px] font-bold uppercase h-5">{ed.status}</Badge>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Eligibility Content */}
            <TabsContent value="eligibility" className="mt-0 focus-visible:outline-none">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider">Title of Eligibility</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider">Rating</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider">Exam Date</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider">Place</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider text-right">Document</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {eligibility.map(el => (
                    <TableRow key={el.id}>
                      <TableCell className="text-xs font-bold text-slate-900">{el.eligibilityType}</TableCell>
                      <TableCell className="text-xs font-bold text-primary">{el.rating}%</TableCell>
                      <TableCell className="text-xs text-slate-500 font-medium">{el.examDate}</TableCell>
                      <TableCell className="text-xs text-slate-500 font-medium">{el.examPlace}</TableCell>
                      <TableCell className="text-right">
                         <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400"><ShieldCheck size={16} /></Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Training Content */}
            <TabsContent value="training" className="mt-0 focus-visible:outline-none">
              <div className="flex justify-between items-center mb-6">
                 <div className="flex gap-4">
                    <div className="px-4 py-2 bg-success/5 rounded-lg border border-success/10 text-center">
                       <p className="text-[9px] font-bold text-success uppercase">Total Verified Hours</p>
                       <p className="text-xl font-bold text-success">{summary?.totalTrainingHours || 0}</p>
                    </div>
                 </div>
                 <Button size="sm" className="h-8 bg-primary"><Plus size={14} className="mr-2" /> Log Training</Button>
              </div>
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider">Training Title</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider">Provider</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider">Period</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider text-center">Hours</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {trainings.map(tr => (
                    <TableRow key={tr.id}>
                      <TableCell>
                         <p className="text-xs font-bold text-slate-900">{tr.title}</p>
                         <p className="text-[9px] text-slate-400 font-bold uppercase">{tr.category} • {tr.mode}</p>
                      </TableCell>
                      <TableCell className="text-xs text-slate-500 font-medium">{tr.provider}</TableCell>
                      <TableCell className="text-[10px] text-slate-500 font-medium">{tr.startDate} to {tr.endDate}</TableCell>
                      <TableCell className="text-center font-bold text-primary">{tr.hours}</TableCell>
                      <TableCell className="text-right">
                         <Badge className={cn(
                           "text-[9px] font-bold h-5 uppercase tracking-tighter",
                           tr.level === 'Mandatory' ? 'bg-primary' : 'bg-slate-200 text-slate-600'
                         )}>{tr.level}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Skills Content Placeholder */}
            <TabsContent value="skills" className="mt-0 focus-visible:outline-none">
               <div className="py-12 flex flex-col items-center justify-center text-center bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
                 <BrainCircuit size={48} className="text-slate-200 mb-4" />
                 <h4 className="text-sm font-bold text-slate-900">Competency Mapping Interface Coming Soon</h4>
                 <p className="text-xs text-slate-500 max-w-xs mt-1">Detailed skills inventory and language proficiency matrix will be available in the next release.</p>
              </div>
            </TabsContent>

            {/* Licenses Content Placeholder */}
            <TabsContent value="licenses" className="mt-0 focus-visible:outline-none">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {licenses.map(lic => {
                    const daysLeft = QualificationsService.getDaysToExpiry(lic.expirationDate);
                    return (
                      <div key={lic.id} className="p-6 bg-white border rounded-2xl shadow-sm space-y-4">
                         <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                               <div className="h-10 w-10 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center">
                                  <FileBadge size={20} />
                               </div>
                               <div>
                                  <p className="text-sm font-bold text-slate-900">{lic.licenseType}</p>
                                  <p className="text-[10px] font-code text-slate-400 font-bold uppercase">{lic.licenseNumber}</p>
                               </div>
                            </div>
                            <Badge className="bg-success h-5 text-[9px] font-bold uppercase">{lic.status}</Badge>
                         </div>
                         <div className="pt-4 border-t flex items-center justify-between">
                            <div>
                               <p className="text-[9px] font-bold text-slate-400 uppercase">Expires On</p>
                               <p className="text-xs font-bold text-slate-700">{lic.expirationDate}</p>
                            </div>
                            <div className="text-right">
                               <p className="text-[9px] font-bold text-slate-400 uppercase">Countdown</p>
                               <p className="text-xs font-bold text-primary">{daysLeft} Days Left</p>
                            </div>
                         </div>
                      </div>
                    );
                  })}
               </div>
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>
    </div>
  );
}
