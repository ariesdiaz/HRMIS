
"use client";

import { PageHeader } from "@/components/ui-custom/page-header";
import { Button } from "@/components/ui/button";
import { 
  Upload, 
  FolderPlus, 
  Search, 
  Filter, 
  ShieldCheck, 
  FileText, 
  LayoutGrid, 
  Clock, 
  AlertTriangle,
  Database,
  History,
  Archive,
  ShieldAlert,
  ArrowRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";

export default function DocumentsPage() {
  return (
    <div className="space-y-8">
      <PageHeader 
        title="Institutional Records Command" 
        subtitle="Global records management and ISO 15489 compliance repository."
        actions={
          <>
            <Button variant="outline" size="sm" className="h-10 px-4 border-slate-200 shadow-sm">
              <Archive className="mr-2 h-4 w-4" /> Global Archive
            </Button>
            <Button className="h-10 bg-primary px-6 shadow-lg shadow-primary/20">
              <Upload className="mr-2 h-4 w-4" /> Batch Ingestion
            </Button>
          </>
        }
      />

      {/* Records Lifecycle Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-primary shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Indexed Records</p>
                <p className="text-3xl font-bold text-slate-900 font-headline mt-1">24,512</p>
                <div className="mt-2 flex items-center gap-1.5 text-[9px] font-bold text-success uppercase">
                   <ShieldCheck size={10} /> Sync: 100%
                </div>
              </div>
              <div className="bg-primary/5 p-4 rounded-2xl text-primary">
                <Database size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-success shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Verified Personnel Files</p>
                <p className="text-3xl font-bold text-slate-900 font-headline mt-1">92.4%</p>
                <Progress value={92.4} className="h-1 mt-3" />
              </div>
              <div className="bg-success/5 p-4 rounded-2xl text-success">
                <ShieldCheck size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-orange-500 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Retention Disposition Due</p>
                <p className="text-3xl font-bold text-slate-900 font-headline mt-1">154</p>
                <div className="mt-2 flex items-center gap-1.5 text-[9px] font-bold text-orange-600 uppercase">
                   <AlertTriangle size={10} /> Action Required
                </div>
              </div>
              <div className="bg-orange-50 p-4 rounded-2xl text-orange-500">
                <Clock size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-destructive shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Compliance Alerts</p>
                <p className="text-3xl font-bold text-slate-900 font-headline mt-1">42</p>
                <div className="mt-2 flex items-center gap-1.5 text-[9px] font-bold text-destructive uppercase">
                   <ShieldAlert size={10} /> Policy Violation
                </div>
              </div>
              <div className="bg-destructive/5 p-4 rounded-2xl text-destructive">
                <ShieldAlert size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Global Archive Browser Interface */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-1 rounded-xl shadow-sm border overflow-hidden">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 border-b">
               <div className="relative w-full md:w-96">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <Input placeholder="Search records by Record Number, Name or Registry Code..." className="pl-10 h-10 border-slate-200" />
               </div>
               <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="h-10 border-slate-200"><Filter size={16} className="mr-2" /> Global Filter</Button>
               </div>
            </div>
            
            <div className="p-12 text-center flex flex-col items-center justify-center min-h-[400px] bg-slate-50/50">
              <div className="bg-white p-8 rounded-3xl border shadow-sm mb-6 flex items-center justify-center text-slate-200">
                <LayoutGrid size={64} strokeWidth={1} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 font-headline">Enterprise Registry Browser</h3>
              <p className="text-slate-500 max-w-sm mt-3 leading-relaxed text-sm font-medium">
                To manage specific personnel records, navigate to the <strong>Personnel Master</strong> and select an employee's Digital 201 Folder.
              </p>
              <div className="flex items-center gap-4 mt-10">
                <Button asChild variant="outline" className="h-11 px-6 border-primary/20 text-primary font-bold">
                  <Link href="/reports">Compliance Reports</Link>
                </Button>
                <Button asChild className="h-11 px-8 bg-primary font-bold shadow-lg shadow-primary/20">
                  <Link href="/employees" className="flex items-center">
                    Personnel Master <ArrowRight size={16} className="ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Global Audit Feed */}
        <Card className="border-slate-200 shadow-sm overflow-hidden h-fit">
           <CardHeader className="bg-slate-50/50 border-b">
              <div className="flex items-center gap-2 mb-1">
                 <History size={16} className="text-primary" />
                 <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-900">Recent Audit Feed</CardTitle>
              </div>
              <CardDescription className="text-[10px] font-medium">Real-time system transaction logs</CardDescription>
           </CardHeader>
           <CardContent className="p-0">
              <div className="divide-y">
                 {[1, 2, 3, 4, 5].map(i => (
                   <div key={i} className="p-4 hover:bg-slate-50 transition-colors group cursor-default">
                      <div className="flex items-start justify-between gap-4">
                         <div className="flex gap-3">
                            <div className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                               <FileText size={14} />
                            </div>
                            <div>
                               <p className="text-xs font-bold text-slate-900">Record Verification</p>
                               <p className="text-[10px] text-slate-500 mt-0.5">Admin verified Appointment Paper for EMP-000124</p>
                            </div>
                         </div>
                         <span className="text-[9px] font-medium text-slate-400">2m ago</span>
                      </div>
                   </div>
                 ))}
              </div>
              <div className="p-4 bg-slate-50 border-t">
                 <Button variant="link" className="w-full text-xs font-bold text-primary p-0 h-auto">View All Logs</Button>
              </div>
           </CardContent>
        </Card>
      </div>
    </div>
  );
}
