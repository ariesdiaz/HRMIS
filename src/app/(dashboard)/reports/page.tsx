
"use client";

import { useState, useEffect } from "react";
import { PageHeader } from "@/components/ui-custom/page-header";
import { ReportService } from "@/services/report.service";
import { DocumentGeneratorService } from "@/services/document-generator.service";
import { ReportDefinition, GovernmentFormTemplate } from "@/types/report.types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  BarChart3, 
  FileText, 
  FilePlus, 
  Search, 
  Filter, 
  Star, 
  Clock, 
  Printer, 
  FileDown,
  LayoutGrid,
  ChevronRight,
  ShieldCheck,
  TrendingUp
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ReportBuilder } from "@/components/reports/report-builder";
import { DocumentTemplates } from "@/components/reports/document-templates";
import { ReportStats } from "@/components/reports/report-stats";

export default function ReportsPage() {
  const [reports, setReports] = useState<ReportDefinition[]>([]);
  const [forms, setForms] = useState<GovernmentFormTemplate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const load = async () => {
      const [repData, formData] = await Promise.all([
        ReportService.getDefinitions(),
        DocumentGeneratorService.getTemplates()
      ]);
      setReports(repData);
      setForms(formData);
      setIsLoading(false);
    };
    load();
  }, []);

  const filteredReports = reports.filter(r => 
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <PageHeader 
        title="Institutional Intelligence" 
        subtitle="Unified reporting engine and statutory document generation."
        actions={
          <div className="flex gap-2">
            <Button variant="outline" className="h-10 border-slate-200 shadow-sm">
              <Clock className="mr-2 h-4 w-4" /> History
            </Button>
            <Button className="h-10 bg-primary shadow-lg shadow-primary/20">
              <FilePlus className="mr-2 h-4 w-4" /> Custom Report
            </Button>
          </div>
        }
      />

      <ReportStats />

      <Tabs defaultValue="dashboard" className="w-full">
        <div className="bg-white p-1 rounded-xl border shadow-sm mb-8 overflow-x-auto no-scrollbar">
          <TabsList className="bg-transparent h-12 gap-1 px-1">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-primary data-[state=active]:text-white h-10 px-6 rounded-lg font-bold transition-all text-xs flex items-center gap-2">
              <LayoutGrid size={14} /> Report Dashboard
            </TabsTrigger>
            <TabsTrigger value="builder" className="data-[state=active]:bg-primary data-[state=active]:text-white h-10 px-6 rounded-lg font-bold transition-all text-xs flex items-center gap-2">
              <BarChart3 size={14} /> Report Builder
            </TabsTrigger>
            <TabsTrigger value="templates" className="data-[state=active]:bg-primary data-[state=active]:text-white h-10 px-6 rounded-lg font-bold transition-all text-xs flex items-center gap-2">
              <FileText size={14} /> Government Forms
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="dashboard" className="mt-0 space-y-8 focus-visible:outline-none">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 px-2">
                 <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest font-headline">Institutional Catalog</h3>
                 <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <Input 
                      placeholder="Search catalog..." 
                      className="pl-10 h-9 text-xs border-slate-200" 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredReports.map(report => (
                  <Card key={report.id} className="hover:shadow-md transition-all group border-slate-200">
                    <CardContent className="p-5 space-y-4">
                       <div className="flex items-start justify-between">
                          <div className="h-10 w-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                             <BarChart3 size={20} />
                          </div>
                          {report.isFavorite && <Star size={16} className="text-warning fill-warning" />}
                       </div>
                       <div>
                          <h4 className="font-bold text-slate-900 leading-tight group-hover:text-primary transition-colors">{report.name}</h4>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{report.code}</p>
                       </div>
                       <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed h-8">
                          {report.description}
                       </p>
                       <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                          <Badge variant="secondary" className="text-[9px] font-bold py-0 h-4 bg-slate-50 border-slate-100 uppercase">{report.module}</Badge>
                          <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold uppercase tracking-widest text-primary hover:gap-2 transition-all">
                             Generate <ChevronRight size={14} className="ml-1" />
                          </Button>
                       </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <Card className="border-slate-200 shadow-sm overflow-hidden">
                 <CardHeader className="bg-slate-50/50 border-b py-4">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-500">Quick Actions</CardTitle>
                 </CardHeader>
                 <CardContent className="p-0">
                    <div className="divide-y divide-slate-50">
                       <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors text-left group">
                          <div className="flex items-center gap-3">
                             <FileDown size={18} className="text-primary" />
                             <span className="text-xs font-bold text-slate-700">Export All Personnel</span>
                          </div>
                          <ChevronRight size={14} className="text-slate-300 group-hover:text-primary" />
                       </button>
                       <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors text-left group">
                          <div className="flex items-center gap-3">
                             <Printer size={18} className="text-primary" />
                             <span className="text-xs font-bold text-slate-700">Print Office Summary</span>
                          </div>
                          <ChevronRight size={14} className="text-slate-300 group-hover:text-primary" />
                       </button>
                       <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors text-left group">
                          <div className="flex items-center gap-3">
                             <Clock size={18} className="text-primary" />
                             <span className="text-xs font-bold text-slate-700">Scheduled Reports</span>
                          </div>
                          <ChevronRight size={14} className="text-slate-300 group-hover:text-primary" />
                       </button>
                    </div>
                 </CardContent>
              </Card>

              <Card className="bg-primary/5 border-primary/10 border-2 border-dashed">
                 <CardContent className="p-8 text-center space-y-4">
                    <div className="h-16 w-16 bg-white rounded-2xl flex items-center justify-center mx-auto text-primary shadow-sm border border-primary/5">
                       <ShieldCheck size={32} />
                    </div>
                    <h5 className="text-sm font-bold text-slate-900 uppercase">Policy Guard</h5>
                    <p className="text-[11px] leading-relaxed text-slate-500 font-medium">
                       Report generation is audited under RA 10173. Ensure that sensitive data remains within authorized institutional devices.
                    </p>
                 </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="builder" className="mt-0 focus-visible:outline-none">
           <ReportBuilder />
        </TabsContent>

        <TabsContent value="templates" className="mt-0 focus-visible:outline-none">
           <DocumentTemplates templates={forms} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
