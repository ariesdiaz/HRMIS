
"use client";

import { PageHeader } from "@/components/ui-custom/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { WorkflowService } from "@/services/workflow.service";
import { useEffect, useState } from "react";
import { WorkflowDefinition } from "@/types/workflow.types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  GitBranch, 
  Plus, 
  Settings2, 
  Eye, 
  History,
  LayoutGrid,
  FileCode,
  ShieldCheck,
  ChevronRight
} from "lucide-react";

export default function WorkflowAdminPage() {
  const [definitions, setDefinitions] = useState<WorkflowDefinition[]>([]);

  useEffect(() => {
    const load = async () => {
      const data = await WorkflowService.getDefinitions();
      setDefinitions(data);
    };
    load();
  }, []);

  return (
    <div className="space-y-8">
      <PageHeader 
        title="Workflow Orchestration" 
        subtitle="Define and manage institutional business processes and approval routing."
        actions={
          <Button className="h-10 bg-primary shadow-lg shadow-primary/20">
            <Plus className="mr-2 h-4 w-4" /> New Workflow Definition
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {definitions.map(wf => (
          <Card key={wf.id} className="border-slate-200 hover:shadow-lg transition-all duration-300 group overflow-hidden">
             <div className="h-1.5 bg-primary w-full opacity-50 group-hover:opacity-100 transition-opacity" />
             <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                   <div className="h-10 w-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary border border-primary/10">
                      <GitBranch size={20} />
                   </div>
                   <Badge className="bg-success h-5 text-[9px] font-bold uppercase tracking-tighter">{wf.status}</Badge>
                </div>
                <div className="mt-4">
                   <CardTitle className="text-lg font-bold">{wf.name}</CardTitle>
                   <CardDescription className="text-[10px] font-code font-bold uppercase tracking-widest text-slate-400 mt-1">
                      {wf.code} • v{wf.version}
                   </CardDescription>
                </div>
             </CardHeader>
             <CardContent className="space-y-6">
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{wf.description}</p>
                
                <div className="space-y-3">
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Orchestration Steps ({wf.steps.length})</p>
                   <div className="flex items-center gap-1.5">
                      {wf.steps.map((step, i) => (
                        <div key={i} className="flex items-center gap-1.5">
                           <div className="h-6 w-6 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600" title={step.name}>
                              {step.stepNumber}
                           </div>
                           {i < wf.steps.length - 1 && <ChevronRight size={10} className="text-slate-300" />}
                        </div>
                      ))}
                   </div>
                </div>

                <div className="pt-4 border-t flex items-center justify-between">
                   <Button variant="ghost" size="sm" className="h-8 text-xs font-bold text-slate-400 hover:text-primary">
                      <Settings2 size={14} className="mr-1.5" /> Designer
                   </Button>
                   <Button variant="ghost" size="sm" className="h-8 text-xs font-bold text-slate-400 hover:text-primary">
                      <History size={14} className="mr-1.5" /> Versions
                   </Button>
                </div>
             </CardContent>
          </Card>
        ))}

        <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center text-center bg-slate-50/50 hover:bg-white transition-colors cursor-pointer group">
           <div className="bg-white p-4 rounded-full border border-slate-100 shadow-sm group-hover:scale-110 transition-transform mb-4">
              <FileCode size={32} className="text-slate-300" />
           </div>
           <h4 className="text-sm font-bold text-slate-900">Custom Automation</h4>
           <p className="text-xs text-slate-500 max-w-[200px] mt-2 leading-relaxed">Design a new logic-based routing path for HR requests.</p>
        </div>
      </div>

      <Card className="border-slate-200 shadow-sm">
         <CardHeader className="bg-slate-50/50 border-b">
            <div className="flex items-center gap-2">
               <ShieldCheck size={18} className="text-primary" />
               <CardTitle className="text-base font-bold">Automation Compliance Logs</CardTitle>
            </div>
         </CardHeader>
         <CardContent className="p-12 text-center">
            <History size={48} className="text-slate-200 mx-auto mb-4" />
            <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">Process execution history will be logged here.</p>
         </CardContent>
      </Card>
    </div>
  );
}
