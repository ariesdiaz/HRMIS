
"use client";

import { PageHeader } from "@/components/ui-custom/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <PageHeader 
        title="System Analytics" 
        subtitle="Visual insights into workforce demographics and trends."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-slate-200/60 shadow-sm">
          <CardHeader>
            <CardTitle>Demographic Trend</CardTitle>
            <CardDescription>Personnel distribution by age and gender.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[400px] bg-slate-50/50 rounded-xl border border-dashed flex items-center justify-center">
              <p className="text-slate-400 text-sm font-bold uppercase tracking-widest italic">Complex Chart Placeholder</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200/60 shadow-sm">
          <CardHeader>
            <CardTitle>Tenure Analysis</CardTitle>
            <CardDescription>Years of service breakdown.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[400px] bg-slate-50/50 rounded-xl border border-dashed flex items-center justify-center">
              <p className="text-slate-400 text-sm font-bold uppercase tracking-widest italic">Pie Chart Placeholder</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
