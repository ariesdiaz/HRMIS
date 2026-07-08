
"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/ui-custom/page-header";
import { OrganizationService } from "@/services/organization.service";
import { PlantillaPosition } from "@/types/organization.types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter, 
  FilePlus, 
  Briefcase, 
  ArrowRight,
  TrendingDown,
  Clock,
  MoreVertical,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LookupService } from "@/services/lookup.service";

export default function PlantillaPage() {
  const [items, setItems] = useState<PlantillaPosition[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const offices = LookupService.getOffices();
  const positions = LookupService.getPositions();

  useEffect(() => {
    const load = async () => {
      const data = await OrganizationService.getPlantilla();
      setItems(data);
      setIsLoading(false);
    };
    load();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader 
        title="Plantilla Management" 
        subtitle="Manage official budget items and position occupancy for personnel allocation."
        actions={
          <div className="flex gap-2">
             <Button variant="outline" className="h-10 border-slate-200">Export Registry</Button>
             <Button className="bg-primary shadow-lg shadow-primary/20">
                <FilePlus className="mr-2 h-4 w-4" /> New Plantilla Item
             </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <Card className="bg-slate-50/50 border-slate-200">
            <CardContent className="p-6">
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Funded Vacancies</p>
               <div className="flex items-end justify-between mt-2">
                  <h3 className="text-3xl font-bold text-slate-900 font-headline">08</h3>
                  <Badge className="bg-success mb-1">Active Budget</Badge>
               </div>
            </CardContent>
         </Card>
         <Card className="bg-slate-50/50 border-slate-200">
            <CardContent className="p-6">
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Items Under Review</p>
               <div className="flex items-end justify-between mt-2">
                  <h3 className="text-3xl font-bold text-slate-900 font-headline">02</h3>
                  <Clock className="text-orange-500 h-6 w-6 mb-1" />
               </div>
            </CardContent>
         </Card>
         <Card className="bg-slate-50/50 border-slate-200">
            <CardContent className="p-6">
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Unfunded Items</p>
               <div className="flex items-end justify-between mt-2">
                  <h3 className="text-3xl font-bold text-slate-900 font-headline">00</h3>
                  <Badge variant="outline" className="mb-1 border-slate-200">Compliant</Badge>
               </div>
            </CardContent>
         </Card>
      </div>

      <Card className="border-slate-200 shadow-sm">
        <div className="p-4 border-b flex flex-col md:flex-row items-center justify-between gap-4">
           <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input placeholder="Search Plantilla No. or Item Code..." className="pl-10 h-10 border-slate-200" />
           </div>
           <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="h-10 border-slate-200"><Filter size={16} className="mr-2" /> Filters</Button>
           </div>
        </div>
        <CardContent className="p-0">
           <Table>
              <TableHeader className="bg-slate-50/50">
                 <TableRow>
                    <TableHead className="text-[10px] font-bold uppercase tracking-widest">Plantilla Number</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-widest">Position & Item No.</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-widest">Assigned Office</TableHead>
                    <TableHead className="text-center text-[10px] font-bold uppercase tracking-widest">SG</TableHead>
                    <TableHead className="text-center text-[10px] font-bold uppercase tracking-widest">Status</TableHead>
                    <TableHead className="text-right text-[10px] font-bold uppercase tracking-widest">Actions</TableHead>
                 </TableRow>
              </TableHeader>
              <TableBody>
                 {isLoading ? (
                   Array.from({ length: 5 }).map((_, i) => (
                     <TableRow key={i}><TableCell colSpan={6} className="h-12 bg-slate-50/30 animate-pulse" /></TableRow>
                   ))
                 ) : (
                   items.map(item => (
                     <TableRow key={item.id} className="hover:bg-slate-50/50 transition-colors">
                        <TableCell className="font-code text-xs font-bold text-slate-900">{item.plantillaNumber}</TableCell>
                        <TableCell>
                           <div className="flex flex-col">
                              <span className="text-sm font-bold text-slate-700">{positions.find(p => p.id === item.positionId)?.title}</span>
                              <span className="text-[10px] font-code font-bold text-slate-400 uppercase">{item.itemNumber}</span>
                           </div>
                        </TableCell>
                        <TableCell>
                           <span className="text-xs font-bold text-slate-500">{offices.find(o => o.id === item.officeId)?.code}</span>
                        </TableCell>
                        <TableCell className="text-center font-bold text-primary">SG-{item.salaryGrade}</TableCell>
                        <TableCell className="text-center">
                           <Badge className={cn(
                             "text-[9px] font-bold h-5 uppercase tracking-tighter",
                             item.occupancyStatus === 'Occupied' ? "bg-success/10 text-success border-success/20" : 
                             item.occupancyStatus === 'Vacant' ? "bg-orange-50 text-orange-600 border-orange-200" : "bg-blue-50 text-blue-600 border-blue-200"
                           )}>
                              {item.occupancyStatus}
                           </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                           <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400"><MoreVertical size={16} /></Button>
                        </TableCell>
                     </TableRow>
                   ))
                 )}
              </TableBody>
           </Table>
        </CardContent>
      </Card>
    </div>
  );
}
