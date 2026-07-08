
"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/ui-custom/page-header";
import { ComplianceService } from "@/services/compliance.service";
import { RulesEngineService } from "@/services/rules-engine.service";
import { GlobalComplianceResult, SystemAlert, SystemReminder } from "@/types/rules.types";
import { ComplianceGauge } from "@/components/compliance/compliance-gauge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ShieldCheck, 
  AlertTriangle, 
  Clock, 
  RefreshCw, 
  Search, 
  Filter, 
  ChevronRight,
  User,
  ExternalLink,
  Info
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export default function ComplianceDashboard() {
  const [data, setData] = useState<GlobalComplianceResult | null>(null);
  const [alerts, setAlerts] = useState<SystemAlert[]>([]);
  const [reminders, setReminders] = useState<SystemReminder[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    setIsLoading(true);
    const [res, al, rem] = await Promise.all([
      ComplianceService.getGlobalCompliance(),
      RulesEngineService.generateAlerts(),
      RulesEngineService.generateReminders()
    ]);
    setData(res);
    setAlerts(al);
    setReminders(rem);
    setIsLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  if (isLoading || !data) {
    return (
      <div className="space-y-8 animate-pulse">
        <Skeleton className="h-10 w-64" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <Skeleton className="h-96 rounded-2xl" />
           <Skeleton className="h-96 lg:col-span-2 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <PageHeader 
        title="Institutional Intelligence" 
        subtitle="Policy-driven compliance audit and predictive HR alerts."
        actions={
          <Button variant="outline" className="h-10" onClick={loadData}>
            <RefreshCw size={16} className="mr-2" /> Refresh Audit
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Overall Score */}
        <Card className="border-slate-200 shadow-lg bg-white overflow-hidden">
          <div className="h-2 bg-primary w-full" />
          <CardHeader className="text-center pb-0 pt-8">
            <CardTitle className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Institutional Score</CardTitle>
          </CardHeader>
          <CardContent className="p-8 flex flex-col items-center">
             <ComplianceGauge score={data.overallScore} label="Unified Compliance" size="lg" className="my-6" />
             <div className="w-full mt-6 space-y-4 pt-6 border-t border-slate-50">
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase">
                   <span>Last Audit</span>
                   <span>{data.lastCalculated}</span>
                </div>
                <Button className="w-full bg-primary font-bold shadow-lg shadow-primary/20 h-11">
                   Generate Compliance PDF
                </Button>
             </div>
          </CardContent>
        </Card>

        {/* Section Breakdown */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
           {data.sections.map(section => (
             <Card key={section.category} className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6 space-y-4">
                   <div className="flex items-start justify-between">
                      <div className="space-y-1">
                         <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest">{section.category}</h4>
                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                            {section.compliantItems} OF {section.totalItems} PERSONNEL
                         </p>
                      </div>
                      <span className={cn(
                        "text-lg font-bold font-code",
                        section.score >= 90 ? "text-success" : section.score >= 70 ? "text-primary" : "text-warning"
                      )}>
                         {section.score}%
                      </span>
                   </div>
                   <Progress value={section.score} className="h-1.5" />
                   {section.missingItems.length > 0 && (
                     <div className="pt-2">
                        <p className="text-[9px] font-bold text-slate-400 uppercase mb-2">Key Bottlenecks</p>
                        <div className="flex flex-wrap gap-1.5">
                           {section.missingItems.map(item => (
                             <Badge key={item} variant="outline" className="bg-slate-50 text-[8px] h-4 font-bold border-slate-200 px-1.5">
                                {item}
                             </Badge>
                           ))}
                        </div>
                     </div>
                   )}
                </CardContent>
             </Card>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
         {/* Alert Center */}
         <div className="lg:col-span-3 space-y-6">
            <div className="flex items-center justify-between px-2">
               <div className="flex items-center gap-2">
                  <AlertTriangle size={18} className="text-destructive" />
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest font-headline">Critical Policy Alerts</h3>
               </div>
               <Button variant="link" className="text-[10px] font-bold text-primary uppercase">View All Findings</Button>
            </div>

            <div className="space-y-4">
               {alerts.map(alert => (
                 <div key={alert.id} className="bg-white border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 group">
                    <div className="flex items-start gap-4">
                       <div className={cn(
                         "h-10 w-10 rounded-xl flex items-center justify-center shrink-0 border shadow-sm",
                         RulesEngineService.getSeverityColor(alert.severity)
                       )}>
                          <AlertTriangle size={20} />
                       </div>
                       <div>
                          <div className="flex items-center gap-3">
                             <h4 className="text-sm font-bold text-slate-900 group-hover:text-primary transition-colors">{alert.message}</h4>
                             <Badge className={cn("text-[8px] h-4 font-bold uppercase tracking-tighter", RulesEngineService.getSeverityColor(alert.severity))}>
                                {alert.severity}
                             </Badge>
                          </div>
                          <div className="mt-1.5 flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase">
                             <span className="flex items-center gap-1.5"><User size={12} /> {alert.employeeName}</span>
                             <span className="text-slate-200">|</span>
                             <span>Module: {alert.module}</span>
                             <span className="text-slate-200">|</span>
                             <span className="flex items-center gap-1.5"><Clock size={12} /> {alert.timestamp}</span>
                          </div>
                       </div>
                    </div>
                    <div className="flex items-center gap-3">
                       <Button variant="outline" size="sm" className="h-9 px-4 text-xs font-bold border-slate-200">Dismiss</Button>
                       <Button className="h-9 px-6 text-xs font-bold bg-primary shadow-lg shadow-primary/20">
                          Resolve Action <ExternalLink size={14} className="ml-2" />
                       </Button>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         {/* Reminders / Watchlist */}
         <div className="space-y-6">
            <div className="flex items-center gap-2 px-2">
               <Clock size={18} className="text-primary" />
               <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest font-headline">System Watchlist</h3>
            </div>

            <Card className="border-slate-200 shadow-sm overflow-hidden">
               <CardContent className="p-0">
                  <div className="divide-y divide-slate-50">
                     {reminders.map(rem => (
                       <div key={rem.id} className="p-4 hover:bg-slate-50 transition-colors cursor-default">
                          <div className="flex items-center justify-between mb-1">
                             <span className="text-[10px] font-bold text-primary uppercase tracking-tighter">{rem.type}</span>
                             <span className={cn(
                               "text-[9px] font-bold px-1.5 rounded uppercase",
                               rem.priority === 'High' ? "text-destructive" : "text-slate-400"
                             )}>{rem.priority}</span>
                          </div>
                          <h5 className="text-xs font-bold text-slate-700 leading-tight">{rem.title}</h5>
                          <p className="text-[9px] font-medium text-slate-400 mt-1 uppercase">Due: {rem.dueDate}</p>
                       </div>
                     ))}
                  </div>
                  <div className="p-4 bg-slate-50/50 border-t">
                     <Button variant="ghost" className="w-full h-8 text-[10px] font-bold text-slate-400 uppercase hover:text-primary">
                        Configure Watchlist <ChevronRight size={14} className="ml-1" />
                     </Button>
                  </div>
               </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/10 border-2 border-dashed">
               <CardContent className="p-6 text-center space-y-3">
                  <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm border border-primary/5 text-primary">
                     <Info size={24} />
                  </div>
                  <h5 className="text-xs font-bold text-slate-900 uppercase">Policy Tip</h5>
                  <p className="text-[10px] leading-relaxed text-slate-500 font-medium">
                     According to MC No. 02 s. 2012, all 201 documents must be digitized and verified within 5 days of ingestion to maintain a <strong>Level 3 Maturity</strong> score.
                  </p>
               </CardContent>
            </Card>
         </div>
      </div>
    </div>
  );
}
