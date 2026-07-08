
"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/ui-custom/page-header";
import { OrganizationService } from "@/services/organization.service";
import { OrgNode } from "@/types/organization.types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Network, 
  Search, 
  ZoomIn, 
  ZoomOut, 
  Maximize, 
  Users2, 
  ArrowRight,
  Info,
  ChevronRight,
  UserCircle
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function OrgChartPage() {
  const [data, setData] = useState<OrgNode | null>(null);

  useEffect(() => {
    const load = async () => {
      const chart = await OrganizationService.getOrgChartData();
      setData(chart);
    };
    load();
  }, []);

  if (!data) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader 
        title="Organizational Hierarchy" 
        subtitle="Visualizing the agency structure and official reporting relationships."
        actions={
          <div className="flex gap-2">
             <Button variant="outline" size="sm" className="h-10 border-slate-200"><Search className="mr-2 h-4 w-4" /> Search Nodes</Button>
             <Button className="bg-primary"><Maximize className="mr-2 h-4 w-4" /> Fullscreen Mode</Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
         <div className="lg:col-span-3 space-y-6">
            <Card className="border-slate-200 shadow-sm overflow-hidden min-h-[600px] flex flex-col">
               <CardHeader className="bg-slate-50/50 border-b py-3 px-6 flex flex-row items-center justify-between">
                  <div className="flex items-center gap-2">
                     <Network size={16} className="text-primary" />
                     <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Tree Visualization</span>
                  </div>
                  <div className="flex items-center gap-1">
                     <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400"><ZoomIn size={16} /></Button>
                     <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400"><ZoomOut size={16} /></Button>
                  </div>
               </CardHeader>
               <CardContent className="flex-1 flex items-center justify-center p-12 bg-[url('https://picsum.photos/seed/bg/1000/1000')] bg-fixed opacity-5 bg-center">
                  <div className="relative flex flex-col items-center gap-20">
                     {/* Root Level */}
                     <OrgChartNode node={data} isRoot />

                     {/* Second Level Connectors */}
                     <div className="absolute top-[120px] h-[40px] w-px bg-slate-200" />
                     <div className="absolute top-[160px] h-px w-[60%] bg-slate-200" />

                     {/* Second Level */}
                     <div className="flex gap-24">
                        {data.children?.map(child => (
                           <div key={child.id} className="relative flex flex-col items-center">
                              <div className="absolute -top-[40px] h-[40px] w-px bg-slate-200" />
                              <OrgChartNode node={child} />
                              
                              {/* Third Level Connectors */}
                              {child.children && (
                                <div className="mt-12 space-y-12">
                                   {child.children.map(grand => (
                                     <div key={grand.id} className="relative pl-12 border-l-2 border-slate-100 py-4">
                                        <div className="absolute left-0 top-1/2 w-8 h-px bg-slate-100" />
                                        <OrgChartNode node={grand} size="sm" />
                                     </div>
                                   ))}
                                </div>
                              )}
                           </div>
                        ))}
                     </div>
                  </div>
               </CardContent>
            </Card>
         </div>

         <div className="space-y-6">
            <Card className="border-slate-200 shadow-sm h-fit">
               <CardHeader className="bg-slate-50/50 border-b py-4">
                  <CardTitle className="text-xs font-bold uppercase tracking-[0.2em]">Node Insights</CardTitle>
               </CardHeader>
               <CardContent className="p-6 space-y-6">
                  <div className="space-y-4">
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Selection</p>
                     <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                        <div className="flex items-center gap-3">
                           <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                              <AvatarImage src={data.photoUrl} />
                              <AvatarFallback>JD</AvatarFallback>
                           </Avatar>
                           <div>
                              <p className="text-sm font-bold text-slate-900">{data.name}</p>
                              <p className="text-[10px] font-bold text-primary uppercase">{data.title}</p>
                           </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-primary/10 space-y-2">
                           <div className="flex justify-between text-[10px]">
                              <span className="text-slate-500 font-bold uppercase">Direct Reports</span>
                              <span className="font-bold text-primary">02 Groups</span>
                           </div>
                           <div className="flex justify-between text-[10px]">
                              <span className="text-slate-500 font-bold uppercase">Total Span</span>
                              <span className="font-bold text-primary">12 Personnel</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="space-y-4">
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Legend</p>
                     <div className="space-y-2">
                        <div className="flex items-center gap-2">
                           <div className="h-3 w-3 rounded bg-primary" />
                           <span className="text-[10px] font-bold text-slate-600 uppercase">Key Executive</span>
                        </div>
                        <div className="flex items-center gap-2">
                           <div className="h-3 w-3 rounded bg-accent" />
                           <span className="text-[10px] font-bold text-slate-600 uppercase">Technical Head</span>
                        </div>
                        <div className="flex items-center gap-2">
                           <div className="h-3 w-3 rounded bg-slate-200" />
                           <span className="text-[10px] font-bold text-slate-600 uppercase">Support Unit</span>
                        </div>
                     </div>
                  </div>
               </CardContent>
            </Card>
         </div>
      </div>
    </div>
  );
}

function OrgChartNode({ node, isRoot = false, size = "default" }: { node: OrgNode, isRoot?: boolean, size?: "default" | "sm" }) {
  return (
    <div className={cn(
      "bg-white border rounded-2xl shadow-sm transition-all hover:shadow-lg hover:-translate-y-1 group cursor-pointer",
      size === "default" ? "p-4 min-w-[200px]" : "p-3 min-w-[160px]",
      isRoot ? "border-primary-foreground border-4 bg-primary ring-4 ring-primary/10" : "border-slate-200"
    )}>
      <div className="flex items-center gap-3">
         <Avatar className={cn("border-2 border-white shadow-sm", size === "default" ? "h-10 w-10" : "h-8 w-8")}>
            <AvatarImage src={node.photoUrl} />
            <AvatarFallback className="bg-slate-100 text-slate-400 text-[10px] font-bold">JD</AvatarFallback>
         </Avatar>
         <div>
            <p className={cn("font-bold tracking-tight leading-none", size === "default" ? "text-sm" : "text-xs", isRoot ? "text-white" : "text-slate-900")}>
               {node.name}
            </p>
            <p className={cn("font-bold uppercase tracking-tighter mt-1", size === "default" ? "text-[10px]" : "text-[9px]", isRoot ? "text-white/70" : "text-primary")}>
               {node.title}
            </p>
         </div>
      </div>
      <div className={cn("mt-3 pt-2 border-t flex items-center justify-between", isRoot ? "border-white/10" : "border-slate-50")}>
         <span className={cn("text-[8px] font-bold uppercase tracking-widest", isRoot ? "text-white/60" : "text-slate-400")}>
            {node.role}
         </span>
         <ChevronRight size={10} className={isRoot ? "text-white/40" : "text-slate-300"} />
      </div>
    </div>
  );
}
