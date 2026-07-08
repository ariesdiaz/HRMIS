
"use client";

import { PageHeader } from "@/components/ui-custom/page-header";
import { Button } from "@/components/ui/button";
import { FileDown, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <PageHeader 
        title="Institutional Reports" 
        subtitle="Generate and download statutory HR reports."
        actions={
          <Button variant="outline" size="sm" className="h-9">
            <Calendar className="mr-2 h-4 w-4" /> Reporting Period
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-slate-200/60 shadow-sm">
          <CardContent className="p-8 flex flex-col items-center justify-center text-center h-[300px]">
            <FileDown className="h-12 w-12 text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-900">Plantilla Utilization Report</h3>
            <p className="text-sm text-slate-500 mt-2 max-w-xs leading-relaxed">
              Standard report for government auditing (CSC Standards).
            </p>
            <Button className="mt-6 w-full max-w-[200px] bg-primary">Generate Report</Button>
          </CardContent>
        </Card>
        
        <Card className="border-slate-200/60 shadow-sm">
          <CardContent className="p-8 flex flex-col items-center justify-center text-center h-[300px]">
            <FileDown className="h-12 w-12 text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-900">Service Record Ledger</h3>
            <p className="text-sm text-slate-500 mt-2 max-w-xs leading-relaxed">
              Consolidated history of service for selected office.
            </p>
            <Button className="mt-6 w-full max-w-[200px] bg-primary">Generate Report</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
