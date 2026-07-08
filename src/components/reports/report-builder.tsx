
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Settings2, 
  Plus, 
  ArrowRight, 
  FileDown, 
  Printer, 
  RotateCcw,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ReportService } from "@/services/report.service";
import { cn } from "@/lib/utils";

export function ReportBuilder() {
  const [selectedModule, setSelectedModule] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const modules = ReportService.getModules();

  const columns = [
    { id: 'name', label: 'Full Name', required: true },
    { id: 'emp_no', label: 'Employee ID', required: true },
    { id: 'office', label: 'Office/Unit' },
    { id: 'position', label: 'Position' },
    { id: 'salary', label: 'Salary Grade' },
    { id: 'status', label: 'Status' },
    { id: 'hire_date', label: 'Hire Date' },
    { id: 'age', label: 'Age' },
    { id: 'email', label: 'Official Email' }
  ];

  const handleGenerate = async () => {
    setIsGenerating(true);
    await new Promise(r => setTimeout(r, 2000));
    setIsGenerating(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Configuration Sidebar */}
      <div className="lg:col-span-1 space-y-6">
        <Card className="border-slate-200 shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b py-4">
             <div className="flex items-center gap-2">
                <Settings2 size={18} className="text-primary" />
                <CardTitle className="text-xs font-bold uppercase tracking-widest">Configuration</CardTitle>
             </div>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase text-slate-500">Target Module</Label>
              <Select onValueChange={setSelectedModule}>
                <SelectTrigger className="h-10 text-xs font-bold"><SelectValue placeholder="Select Module" /></SelectTrigger>
                <SelectContent>
                  {modules.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase text-slate-500">Output Format</Label>
              <Select defaultValue="PDF">
                <SelectTrigger className="h-10 text-xs font-bold"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="PDF">PDF (Enterprise Layout)</SelectItem>
                  <SelectItem value="Excel">Excel (Data Sheet)</SelectItem>
                  <SelectItem value="CSV">CSV (Raw Archive)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="pt-4 border-t border-slate-50 space-y-3">
               <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Saved Parameters</p>
               <div className="space-y-2">
                  <Badge variant="outline" className="w-full justify-start text-[10px] font-bold h-8 border-slate-100 bg-slate-50 cursor-pointer hover:bg-white transition-colors">
                     Last Month Summary
                  </Badge>
                  <Badge variant="outline" className="w-full justify-start text-[10px] font-bold h-8 border-slate-100 bg-slate-50 cursor-pointer hover:bg-white transition-colors">
                     Active Plantilla Audit
                  </Badge>
               </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Builder Workspace */}
      <div className="lg:col-span-3 space-y-8">
        <Card className="border-slate-200 shadow-lg overflow-hidden min-h-[600px] flex flex-col">
          <div className="h-2 bg-primary w-full" />
          <CardHeader className="bg-white border-b py-6 px-8">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <CardTitle className="text-xl font-bold font-headline">Custom Report Designer</CardTitle>
                  <CardDescription className="text-xs font-medium text-slate-500 mt-1">Configure columns and institutional filters for data extraction.</CardDescription>
                </div>
                <div className="flex items-center gap-3">
                   <Button variant="outline" className="h-10 border-slate-200">
                      <RotateCcw size={16} className="mr-2" /> Reset
                   </Button>
                   <Button className="bg-primary h-10 px-8 shadow-lg shadow-primary/20 font-bold" onClick={handleGenerate} disabled={isGenerating || !selectedModule}>
                      {isGenerating ? 'Generating...' : <><FileDown size={16} className="mr-2" /> Extract Data</>}
                   </Button>
                </div>
             </div>
          </CardHeader>
          
          <CardContent className="flex-1 p-8 overflow-y-auto">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Column Selection */}
                <div className="space-y-6">
                   <div className="flex items-center gap-2 border-l-4 border-primary pl-3">
                      <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest">Column Selection</h4>
                   </div>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                      {columns.map(col => (
                        <div key={col.id} className="flex items-center space-x-3 group">
                           <Checkbox id={col.id} checked={col.required} disabled={col.required} />
                           <label htmlFor={col.id} className="text-xs font-medium text-slate-600 group-hover:text-primary transition-colors cursor-pointer select-none">
                              {col.label} {col.required && <span className="text-[9px] text-slate-300 ml-1">(System Required)</span>}
                           </label>
                        </div>
                      ))}
                      <button className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-widest hover:underline pt-2">
                         <Plus size={12} /> Add Calculated Field
                      </button>
                   </div>
                </div>

                {/* Filter Logic */}
                <div className="space-y-6">
                   <div className="flex items-center gap-2 border-l-4 border-accent pl-3">
                      <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest">Filter Logic</h4>
                   </div>
                   <div className="space-y-4">
                      <div className="p-4 bg-slate-50/50 rounded-xl border border-dashed border-slate-200 text-center">
                         <AlertCircle size={24} className="mx-auto text-slate-200 mb-2" />
                         <p className="text-[11px] text-slate-400 font-bold uppercase">No active filters applied</p>
                         <p className="text-[10px] text-slate-400 mt-1">Data extraction will include the full institutional registry.</p>
                         <Button variant="outline" size="sm" className="mt-4 h-8 bg-white border-slate-200 text-[10px] font-bold uppercase tracking-widest">
                            Add Dynamic Filter
                         </Button>
                      </div>
                   </div>
                </div>
             </div>

             <div className="mt-12 pt-8 border-t border-slate-100">
                <div className="flex items-center gap-2 mb-6">
                   <CheckCircle2 size={16} className="text-success" />
                   <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest">Data Preview Profile</h4>
                </div>
                <div className="h-40 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100">
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] italic">Preview matrix will populate after parameter validation</p>
                </div>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
