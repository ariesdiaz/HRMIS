
"use client";

import { GovernmentFormTemplate } from "@/types/report.types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  Download, 
  Printer, 
  ChevronRight, 
  ExternalLink,
  ShieldCheck,
  Search
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface Props {
  templates: GovernmentFormTemplate[];
}

export function DocumentTemplates({ templates }: Props) {
  const [query, setQuery] = useState("");

  const filtered = templates.filter(t => 
    t.name.toLowerCase().includes(query.toLowerCase()) || 
    t.code.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-2">
         <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest font-headline">Statutory Document Registry</h3>
            <p className="text-xs font-medium text-slate-500 mt-1">Official government forms aligned with national standards.</p>
         </div>
         <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input 
              placeholder="Search forms by CSC code..." 
              className="pl-10 h-10 border-slate-200 shadow-sm" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(template => (
          <Card key={template.id} className="hover:shadow-xl transition-all duration-300 border-slate-200 group overflow-hidden">
             <div className="h-1.5 bg-accent w-full opacity-30 group-hover:opacity-100 transition-opacity" />
             <CardContent className="p-6 space-y-6">
                <div className="flex items-start justify-between">
                   <div className="h-12 w-12 bg-accent/5 rounded-2xl flex items-center justify-center text-accent border border-accent/10 shadow-inner group-hover:scale-110 transition-transform">
                      <FileText size={24} />
                   </div>
                   <Badge variant="outline" className="text-[9px] font-bold border-accent/20 text-accent bg-accent/5 px-2">
                      {template.agency} STANDARD
                   </Badge>
                </div>
                <div>
                   <h4 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-primary transition-colors">{template.name}</h4>
                   <p className="text-[10px] font-code font-bold text-slate-400 uppercase tracking-widest mt-1">{template.code}</p>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                   {template.description}
                </p>
                <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                   <div className="flex items-center gap-2">
                      <ShieldCheck size={14} className="text-success/60" />
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Verified Template</span>
                   </div>
                   <Button variant="ghost" size="sm" className="h-9 px-4 text-[10px] font-bold uppercase tracking-widest text-primary hover:bg-primary/5">
                      Batch Generate <ChevronRight size={14} className="ml-1" />
                   </Button>
                </div>
             </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12 p-12 text-center bg-slate-900 text-white rounded-3xl shadow-2xl relative overflow-hidden">
         <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12">
            <FileText size={200} />
         </div>
         <h4 className="text-2xl font-bold font-headline relative z-10">Document Automation Command</h4>
         <p className="text-white/60 max-w-lg mx-auto mt-4 text-sm font-medium relative z-10 leading-relaxed">
            Need a custom institutional template for certificates or internal clearances? Use the enterprise designer to map system fields to your PDF layouts.
         </p>
         <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <Button className="h-12 px-10 bg-accent hover:bg-accent/90 text-white font-bold shadow-lg shadow-accent/20">
               Launch Template Designer
            </Button>
            <Button variant="outline" className="h-12 px-8 bg-transparent border-white/20 text-white hover:bg-white/5 font-bold">
               <ExternalLink size={16} className="mr-2" /> Documentation
            </Button>
         </div>
      </div>
    </div>
  );
}
