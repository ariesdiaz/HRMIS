
"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/ui-custom/page-header";
import { DashboardService } from "@/services/dashboard.service";
import { AnalyticsService } from "@/services/analytics.service";
import { DashboardMetrics, WorkforceAnalytics, SmartInsight } from "@/types/dashboard.types";
import { MetricsGrid } from "@/components/dashboard/metrics-grid";
import { AnalyticsCharts } from "@/components/dashboard/analytics-charts";
import { SmartInsightsPanel } from "@/components/dashboard/smart-insights-panel";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { LayoutGrid, RefreshCw, Filter, Settings2, ShieldCheck, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [analytics, setAnalytics] = useState<WorkforceAnalytics | null>(null);
  const [insights, setInsights] = useState<SmartInsight[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [m, a, i] = await Promise.all([
        DashboardService.getMetrics(),
        AnalyticsService.getWorkforceAnalytics(),
        DashboardService.getSmartInsights()
      ]);
      setMetrics(m);
      setAnalytics(a);
      setInsights(i);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-8 animate-pulse">
        <Skeleton className="h-10 w-64" />
        <div className="grid grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 rounded-2xl" />)}
        </div>
        <div className="grid grid-cols-3 gap-8">
          <Skeleton className="h-96 lg:col-span-2 rounded-2xl" />
          <Skeleton className="h-96 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      {/* Executive Header */}
      <PageHeader 
        title="Institutional Intelligence" 
        subtitle="Real-time unified executive dashboard and workforce analytics."
        actions={
          <div className="flex gap-2">
            <Button variant="outline" className="h-10 border-slate-200 shadow-sm" onClick={loadData}>
              <RefreshCw size={16} className="mr-2" /> Refresh Data
            </Button>
            <Button className="h-10 bg-primary shadow-lg shadow-primary/20">
              <Settings2 size={16} className="mr-2" /> Customize Dashboard
            </Button>
          </div>
        }
      />

      {/* Global Metrics Grid */}
      {metrics && <MetricsGrid metrics={metrics} />}

      {/* Smart Intelligence Panel */}
      <SmartInsightsPanel insights={insights} />

      {/* Analytics Visualization Suite */}
      {analytics && <AnalyticsCharts analytics={analytics} />}

      {/* Secondary Dashboard Modules */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <Card className="border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b bg-slate-50/50 flex items-center justify-between">
               <div className="flex items-center gap-2">
                  <ShieldCheck size={18} className="text-primary" />
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Compliance Health Center</span>
               </div>
               <Badge className="bg-success text-[9px] uppercase font-bold px-2">System Healthy</Badge>
            </div>
            <CardContent className="p-8 grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
               <div className="space-y-2">
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">201 Folder Integrity</p>
                  <p className="text-2xl font-bold text-slate-900 font-headline">94%</p>
                  <div className="h-1 w-16 bg-success/20 rounded-full mx-auto overflow-hidden"><div className="h-full bg-success w-[94%]" /></div>
               </div>
               <div className="space-y-2">
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Training Compliance</p>
                  <p className="text-2xl font-bold text-slate-900 font-headline">88%</p>
                  <div className="h-1 w-16 bg-primary/20 rounded-full mx-auto overflow-hidden"><div className="h-full bg-primary w-[88%]" /></div>
               </div>
               <div className="space-y-2">
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">PDS Verification</p>
                  <p className="text-2xl font-bold text-slate-900 font-headline">100%</p>
                  <div className="h-1 w-16 bg-success/20 rounded-full mx-auto overflow-hidden"><div className="h-full bg-success w-full" /></div>
               </div>
            </CardContent>
         </Card>

         <Card className="border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b bg-slate-50/50 flex items-center justify-between">
               <div className="flex items-center gap-2">
                  <Clock size={18} className="text-primary" />
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Approval Workflow Pulse</span>
               </div>
               <Badge variant="outline" className="text-[9px] uppercase font-bold border-slate-200">FY 2024</Badge>
            </div>
            <CardContent className="p-8 flex flex-col justify-center min-h-[140px]">
               <div className="flex items-center justify-around gap-4">
                  <div className="text-center">
                     <p className="text-[10px] font-bold text-slate-400 uppercase">Avg. Approval Time</p>
                     <p className="text-xl font-bold text-slate-900">2.4 Days</p>
                  </div>
                  <div className="h-10 w-px bg-slate-100" />
                  <div className="text-center">
                     <p className="text-[10px] font-bold text-slate-400 uppercase">Throughput Rate</p>
                     <p className="text-xl font-bold text-slate-900">92%</p>
                  </div>
                  <div className="h-10 w-px bg-slate-100" />
                  <div className="text-center">
                     <p className="text-[10px] font-bold text-slate-400 uppercase">Task Recirculation</p>
                     <p className="text-xl font-bold text-orange-600">4%</p>
                  </div>
               </div>
            </CardContent>
         </Card>
      </div>

      {/* Global System Status Footer */}
      <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
         <div className="flex items-center gap-6">
            <span>DILG-BI Engine v1.0.0</span>
            <span className="flex items-center gap-1.5"><ShieldCheck size={12} className="text-success" /> Data Privacy Compliant</span>
         </div>
         <div className="flex items-center gap-4">
            <span>Environment: Production Legacy Integration</span>
            <span className="text-slate-200">|</span>
            <span>Security Layer: Active-MFA</span>
         </div>
      </div>
    </div>
  );
}
