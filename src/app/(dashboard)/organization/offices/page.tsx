
"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/ui-custom/page-header";
import { OrganizationService } from "@/services/organization.service";
import { OrgOffice } from "@/types/organization.types";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Plus, 
  Building2, 
  MoreVertical, 
  Filter, 
  ChevronRight, 
  User,
  ShieldCheck,
  RefreshCw
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

export default function OfficesPage() {
  const [offices, setOffices] = useState<OrgOffice[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadOffices = async () => {
    setIsLoading(true);
    const data = await OrganizationService.getOffices();
    setOffices(data);
    setIsLoading(false);
  };

  useEffect(() => {
    loadOffices();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader 
        title="Office Management" 
        subtitle="Configure and manage organizational units and administrative divisions."
        actions={
          <Button className="bg-primary">
            <Plus className="mr-2 h-4 w-4" /> Add New Office
          </Button>
        }
      />

      <Card className="border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b bg-slate-50/50 flex flex-col md:flex-row items-center justify-between gap-4">
           <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input placeholder="Search office code or name..." className="pl-10 h-10 border-slate-200" />
           </div>
           <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" onClick={loadOffices} className="text-slate-400"><RefreshCw size={18} /></Button>
              <Button variant="outline" size="sm" className="h-10 border-slate-200"><Filter size={16} className="mr-2" /> Global Filter</Button>
           </div>
        </div>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50/30">
              <TableRow>
                <TableHead className="w-[120px] text-[10px] font-bold uppercase tracking-widest">Office Code</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-widest">Unit Name</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-widest">Division Head</TableHead>
                <TableHead className="text-center text-[10px] font-bold uppercase tracking-widest">Order</TableHead>
                <TableHead className="text-center text-[10px] font-bold uppercase tracking-widest">Status</TableHead>
                <TableHead className="text-right text-[10px] font-bold uppercase tracking-widest">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell colSpan={6}><div className="h-8 w-full bg-slate-50 animate-pulse rounded" /></TableCell>
                  </TableRow>
                ))
              ) : (
                offices.map(office => (
                  <TableRow key={office.id} className="hover:bg-slate-50/50 transition-colors">
                    <TableCell className="font-code text-xs font-bold text-slate-600">{office.code}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-primary/5 text-primary flex items-center justify-center">
                          <Building2 size={16} />
                        </div>
                        <span className="text-sm font-bold text-slate-900">{office.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                         <div className="h-6 w-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                            <User size={12} />
                         </div>
                         <span className="text-xs font-medium text-slate-600">{office.headName}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center text-xs font-bold text-slate-400">{office.displayOrder}</TableCell>
                    <TableCell className="text-center">
                      <Badge className={office.status === 'Active' ? 'bg-success/10 text-success border-success/20 h-5 text-[9px] uppercase' : 'bg-slate-100 text-slate-500 h-5 text-[9px] uppercase'}>
                         {office.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                       <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                             <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400"><MoreVertical size={16} /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48">
                             <DropdownMenuItem><ChevronRight size={14} className="mr-2" /> View Details</DropdownMenuItem>
                             <DropdownMenuItem><RefreshCw size={14} className="mr-2" /> Update Structure</DropdownMenuItem>
                             <DropdownMenuItem className="text-destructive"><RefreshCw size={14} className="mr-2" /> Deactivate Unit</DropdownMenuItem>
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
    </div>
  );
}
