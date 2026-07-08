
"use client";

import { PageHeader } from "@/components/ui-custom/page-header";
import { StatCard } from "@/components/ui-custom/stat-card";
import { Users, FileText, Clock, AlertCircle, FilePlus, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader 
        title="Institutional Dashboard" 
        subtitle="Real-time summary of personnel statistics and 201 operations."
        actions={
          <>
            <Button variant="outline" size="sm" className="h-9">
              <Filter className="mr-2 h-4 w-4" /> Filters
            </Button>
            <Button className="h-9 bg-primary">
              <FilePlus className="mr-2 h-4 w-4" /> New Transaction
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Personnel" 
          value="1,248" 
          icon={Users} 
          description="Active Plantilla"
          variant="primary"
          trend={{ value: "2.4%", positive: true }}
        />
        <StatCard 
          title="Updated 201 Files" 
          value="94.2%" 
          icon={FileText} 
          description="Documentation Rate"
          variant="success"
        />
        <StatCard 
          title="Pending Requests" 
          value="12" 
          icon={Clock} 
          description="Awaiting Approval"
          variant="warning"
        />
        <StatCard 
          title="System Alerts" 
          value="3" 
          icon={AlertCircle} 
          description="Critical Audits"
          variant="destructive"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-slate-200/60 shadow-sm">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest system-wide actions and updates.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex flex-col items-center justify-center text-center p-8 bg-slate-50/50 rounded-xl border border-dashed">
              <p className="text-slate-400 text-sm font-medium">Activity visualization placeholder.</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200/60 shadow-sm">
          <CardHeader>
            <CardTitle>Document Stats</CardTitle>
            <CardDescription>Breakdown by classification.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex flex-col items-center justify-center text-center p-8 bg-slate-50/50 rounded-xl border border-dashed">
              <p className="text-slate-400 text-sm font-medium">Statistical chart placeholder.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
