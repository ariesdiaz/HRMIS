
"use client";

import { use, useState, useEffect } from "react";
import { EmployeeService } from "@/services/employee.service";
import { Employee } from "@/types/employee.types";
import { PageHeader } from "@/components/ui-custom/page-header";
import { ProfileHeader } from "@/components/employees/profile-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Printer, FileText, ChevronLeft } from "lucide-react";
import Link from "next/link";

export default function EmployeeProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const data = await EmployeeService.getById(id);
      setEmployee(data || null);
      setIsLoading(false);
    };
    load();
  }, [id]);

  if (isLoading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-12 w-1/3" />
        <Skeleton className="h-64 w-full rounded-2xl" />
        <Skeleton className="h-96 w-full" />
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
    { value: 'personal', label: 'Personal Information' },
    { value: 'employment', label: 'Employment History' },
    { value: 'education', label: 'Education & Eligibility' },
    { value: 'digital-201', label: 'Digital 201 Folder' },
    { value: 'performance', label: 'Performance (IPCR)' },
    { value: 'audit', label: 'Audit Trail' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4 mb-2">
        <Button variant="ghost" size="icon" asChild className="h-8 w-8 text-slate-500">
          <Link href="/employees"><ChevronLeft size={20} /></Link>
        </Button>
        <div className="h-4 w-px bg-slate-300" />
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Masterfile View</span>
      </div>

      <ProfileHeader employee={employee} />

      <Tabs defaultValue="personal" className="w-full">
        <div className="bg-white p-1 rounded-xl shadow-sm border mb-8 overflow-x-auto">
          <TabsList className="bg-transparent h-12 gap-2">
            {tabItems.map(tab => (
              <TabsTrigger 
                key={tab.value} 
                value={tab.value} 
                className="data-[state=active]:bg-primary data-[state=active]:text-white h-10 px-6 rounded-lg font-semibold transition-all"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {tabItems.map(tab => (
          <TabsContent key={tab.value} value={tab.value}>
            <Card className="border-slate-200/60 shadow-lg">
              <CardContent className="p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
                <div className="bg-primary/5 p-6 rounded-full mb-6 text-primary">
                  <FileText size={48} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{tab.label}</h3>
                <p className="text-slate-500 max-w-sm mt-2 leading-relaxed">
                  The data visualization for this module is currently in development. Audit records will be visible here once migration to the central data lake is complete.
                </p>
                <div className="mt-8 flex gap-4">
                  <Button variant="outline" className="border-primary/20 text-primary">
                    <Printer className="mr-2 h-4 w-4" /> Print Segment
                  </Button>
                  <Button className="bg-primary px-8">Edit Records</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
