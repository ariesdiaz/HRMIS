
"use client";

import { use, useState, useEffect } from "react";
import { EmployeeService } from "@/services/employee.service";
import { EmployeeProfileService } from "@/services/employee-profile.service";
import { Employee } from "@/types/employee.types";
import { EmployeeProfile } from "@/types/employee-profile.types";
import { ProfileHeader } from "@/components/employees/profile-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Printer, ChevronLeft, UserCircle, Briefcase, GraduationCap, FolderOpen, LineChart, Clock, ShieldCheck, Stethoscope, Award, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { Digital201Folder } from "@/components/documents/digital-201-folder";
import { PersonalInfoForm } from "@/components/employees/profile/personal-info-form";
import { ProfileCompletionBar } from "@/components/employees/profile/profile-completion-bar";
import { EmploymentTabContent } from "@/components/employment/employment-tab-content";
import { QualificationsTabContent } from "@/components/qualifications/qualifications-tab-content";

export default function EmployeeProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [profile, setProfile] = useState<EmployeeProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [empData, profileData] = await Promise.all([
        EmployeeService.getById(id),
        EmployeeProfileService.getProfile(id)
      ]);
      setEmployee(empData || null);
      setProfile(profileData || null);
      setIsLoading(false);
    };
    load();
  }, [id]);

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="flex gap-4 items-center">
          <Skeleton className="h-10 w-10 rounded-full" />
          <Skeleton className="h-8 w-1/4" />
        </div>
        <Skeleton className="h-64 w-full rounded-2xl" />
        <div className="flex gap-4 mt-8">
           <Skeleton className="h-10 w-32" />
           <Skeleton className="h-10 w-32" />
           <Skeleton className="h-10 w-32" />
        </div>
        <Skeleton className="h-96 w-full mt-4" />
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-bold text-slate-900">Personnel Record Not Found</h2>
        <Button asChild variant="outline"><Link href="/employees">Back to Directory</Link></Button>
      </div>
    );
  }

  const tabItems = [
    { value: 'personal', label: 'Personal Info', icon: UserCircle },
    { value: 'employment', label: 'Employment', icon: Briefcase },
    { value: 'qualifications', label: 'Qualifications', icon: GraduationCap },
    { value: 'digital-201', label: 'Digital 201 Folder', icon: FolderOpen },
    { value: 'leave', label: 'Leave Records', icon: Clock },
    { value: 'medical', label: 'Medical', icon: Stethoscope },
    { value: 'awards', label: 'Awards', icon: Award },
    { value: 'audit', label: 'Audit Trail', icon: ShieldCheck },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      <div className="flex items-center gap-4 mb-2">
        <Button variant="ghost" size="icon" asChild className="h-8 w-8 text-slate-500 hover:bg-white hover:text-primary transition-all">
          <Link href="/employees"><ChevronLeft size={20} /></Link>
        </Button>
        <div className="h-4 w-px bg-slate-300" />
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-headline">Masterfile Explorer</span>
      </div>

      <ProfileHeader employee={employee} />

      <ProfileCompletionBar percentage={profile?.completionPercentage || 0} />

      <Tabs defaultValue="personal" className="w-full">
        <div className="bg-white p-1 rounded-xl shadow-sm border mb-8 sticky top-[68px] z-30 overflow-x-auto no-scrollbar">
          <TabsList className="bg-transparent h-12 gap-1 px-1">
            {tabItems.map(tab => {
              const TabIcon = tab.icon;
              return (
                <TabsTrigger 
                  key={tab.value} 
                  value={tab.value} 
                  className="data-[state=active]:bg-primary data-[state=active]:text-white h-10 px-4 rounded-lg font-bold transition-all text-xs flex items-center gap-2 whitespace-nowrap"
                >
                  <TabIcon size={14} />
                  {tab.label}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </div>

        <TabsContent value="personal" className="focus-visible:outline-none focus-visible:ring-0">
          {profile ? <PersonalInfoForm profile={profile} /> : <div className="p-20 text-center text-slate-400">Profile data missing in registry.</div>}
        </TabsContent>

        <TabsContent value="employment" className="focus-visible:outline-none focus-visible:ring-0">
          <EmploymentTabContent employeeId={employee.id} />
        </TabsContent>

        <TabsContent value="qualifications" className="focus-visible:outline-none focus-visible:ring-0">
          <QualificationsTabContent employeeId={employee.id} />
        </TabsContent>

        <TabsContent value="digital-201" className="focus-visible:outline-none focus-visible:ring-0">
          <Digital201Folder employeeId={employee.id} />
        </TabsContent>

        {tabItems.filter(t => !['personal', 'employment', 'qualifications', 'digital-201'].includes(t.value)).map(tab => (
          <TabsContent key={tab.value} value={tab.value} className="focus-visible:outline-none focus-visible:ring-0">
            <Card className="border-slate-200/60 shadow-lg min-h-[500px]">
              <CardContent className="p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
                <div className="bg-primary/5 p-6 rounded-2xl mb-6 text-primary animate-pulse">
                  <tab.icon size={48} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 font-headline">{tab.label}</h3>
                <p className="text-slate-500 max-w-md mt-2 leading-relaxed font-medium text-sm">
                  The {tab.label.toLowerCase()} module is currently in the active development cycle. Live registry synchronization for this segment is coming soon.
                </p>
                <div className="mt-8 flex gap-4">
                  <Button variant="outline" className="border-primary/20 text-primary h-11 px-6">
                    <Printer className="mr-2 h-4 w-4" /> Print Segment Report
                  </Button>
                  <Button className="bg-primary h-11 px-8">Add Entry</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
