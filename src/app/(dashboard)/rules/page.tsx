
"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/ui-custom/page-header";
import { RulesEngineService } from "@/services/rules-engine.service";
import { HRRule } from "@/types/rules.types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Settings, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  ShieldCheck, 
  History,
  PlayCircle,
  ToggleLeft,
  ToggleRight
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export default function RulesManagement() {
  const [rules, setRules] = useState<HRRule[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const data = await RulesEngineService.getActiveRules();
      setRules(data);
      setIsLoading(false);
    };
    load();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader 
        title="Rule Orchestration" 
        subtitle="Manage automated policy evaluation, data validation, and HR business logic."
        actions={
          <div className="flex gap-2">
             <Button variant="outline" className="h-10"><PlayCircle size={16} className="mr-2" /> Policy Tester</Button>
             <Button className="bg-primary shadow-lg shadow-primary/20">
                <Plus size={18} className="mr-2" /> Define New Rule
             </Button>
          </div>
        }
      />

      <Card className="border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b bg-slate-50/50 flex flex-col md:flex-row items-center justify-between gap-4">
           <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input placeholder="Search rule code or description..." className="pl-10 h-10 border-slate-200" />
           </div>
           <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="h-10 border-slate-200"><Filter size={16} className="mr-2" /> Category</Button>
           </div>
        </div>
        <CardContent className="p-0">
           <Table>
              <TableHeader className="bg-slate-50/30">
                 <TableRow>
                    <TableHead className="w-[150px] text-[10px] font-bold uppercase tracking-widest">Rule Code</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-widest">Name & Logic</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-widest">Category</TableHead>
                    <TableHead className="text-center text-[10px] font-bold uppercase tracking-widest">Severity</TableHead>
                    <TableHead className="text-center text-[10px] font-bold uppercase tracking-widest">State</TableHead>
                    <TableHead className="text-right text-[10px] font-bold uppercase tracking-widest">Actions</TableHead>
                 </TableRow>
              </TableHeader>
              <TableBody>
                 {isLoading ? (
                   Array.from({ length: 5 }).map((_, i) => (
                     <TableRow key={i}><TableCell colSpan={6} className="h-12 bg-slate-50/30 animate-pulse" /></TableRow>
                   ))
                 ) : rules.length === 0 ? (
                   <TableRow><TableCell colSpan={6} className="h-48 text-center text-slate-400 font-bold uppercase">No rules defined.</TableCell></TableRow>
                 ) : (
                   rules.map(rule => (
                     <TableRow key={rule.id} className="hover:bg-slate-50/50 transition-colors">
                        <TableCell className="font-code text-xs font-bold text-slate-600 uppercase">{rule.code}</TableCell>
                        <TableCell>
                           <div className="flex flex-col">
                              <span className="text-sm font-bold text-slate-900 leading-tight">{rule.name}</span>
                              <span className="text-[10px] font-medium text-slate-400 mt-1 line-clamp-1">{rule.description}</span>
                           </div>
                        </TableCell>
                        <TableCell>
                           <Badge variant="outline" className="text-[9px] font-bold border-slate-200 bg-white h-5">
                              {rule.category.replace('_', ' ')}
                           </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                           <Badge className={cn("text-[9px] font-bold h-5 uppercase tracking-tighter", RulesEngineService.getSeverityColor(rule.severity))}>
                              {rule.severity}
                           </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                           {rule.enabled ? (
                             <div className="flex items-center justify-center text-success"><ToggleRight size={24} /></div>
                           ) : (
                             <div className="flex items-center justify-center text-slate-200"><ToggleLeft size={24} /></div>
                           )}
                        </TableCell>
                        <TableCell className="text-right">
                           <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                 <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400"><MoreVertical size={16} /></Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                 <DropdownMenuItem><Settings size={14} className="mr-2" /> Modify Logic</DropdownMenuItem>
                                 <DropdownMenuItem><History size={14} className="mr-2" /> Execution Log</DropdownMenuItem>
                                 <DropdownMenuItem className="text-destructive"><ToggleLeft size={14} className="mr-2" /> Disable Rule</DropdownMenuItem>
                              </DropdownMenuContent>
                           </DropdownMenu>
                        </TableCell>
                     </TableRow>
                   ))
                 )}
              </TableBody>
           </Table>
        </CardContent>
      </Card>

      <Card className="bg-primary/5 border-primary/10 border-2 border-dashed">
         <CardContent className="p-8 flex flex-col md:flex-row items-center gap-6">
            <div className="h-16 w-16 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm border border-primary/5">
               <ShieldCheck size={32} />
            </div>
            <div className="flex-1 space-y-1 text-center md:text-left">
               <h4 className="text-base font-bold text-slate-900">Security-By-Design Protocol</h4>
               <p className="text-sm text-slate-500 font-medium leading-relaxed">
                  Rules defined here are immutable once executed in a production cycle to ensure audit integrity. Revisions generate a new version record automatically.
               </p>
            </div>
            <Button variant="outline" className="bg-white border-slate-200">Review Version History</Button>
         </CardContent>
      </Card>
    </div>
  );
}
