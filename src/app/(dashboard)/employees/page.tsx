
"use client";

import { useState } from "react";
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  MoreHorizontal, 
  FileText, 
  Download, 
  ShieldAlert
} from "lucide-react";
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const mockEmployees = [
  { id: "2024-001", name: "Maria Clara Santos", position: "Administrative Officer V", department: "FAD - HR Section", status: "Permanent", level: "Professional" },
  { id: "2024-002", name: "Ricardo Dalisay", position: "Planning Officer III", department: "LGMED", status: "Permanent", level: "Professional" },
  { id: "2024-003", name: "Jose Rizal Jr.", position: "Local Government Operations Officer VI", department: "Regional Office", status: "Co-Terminous", level: "Managerial" },
  { id: "2024-004", name: "Gabriela Silang", position: "Information Technology Officer I", department: "ORD - IT Section", status: "Permanent", level: "Professional" },
  { id: "2024-005", name: "Juan Luna", position: "Accountant III", department: "FAD - Accounting", status: "Permanent", level: "Professional" },
];

export default function EmployeeListing() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-primary font-headline">Employee 201 Repository</h1>
          <p className="text-muted-foreground mt-1">Secured digital storage for personnel service records and documents.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Bulk Export
          </Button>
          <Button className="bg-accent hover:bg-accent/90">
            <Plus className="mr-2 h-4 w-4" /> New Employee Record
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-4 rounded-xl border border-blue-100 flex items-center gap-4">
          <div className="bg-blue-50 p-3 rounded-lg text-primary">
            <Users size={24} />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Active Personnel</p>
            <p className="text-2xl font-bold">1,248</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-green-100 flex items-center gap-4">
          <div className="bg-green-50 p-3 rounded-lg text-green-700">
            <FileText size={24} />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Updated 201 Files</p>
            <p className="text-2xl font-bold">94%</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-amber-100 flex items-center gap-4">
          <div className="bg-amber-50 p-3 rounded-lg text-amber-600">
            <ShieldAlert size={24} />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Audits Required</p>
            <p className="text-2xl font-bold">18</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border shadow-sm">
        <div className="p-4 border-b flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by name, ID, or position..." 
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Button variant="outline" size="sm" className="flex-1 md:flex-none">
              <Filter className="mr-2 h-4 w-4" /> Filters
            </Button>
          </div>
        </div>
        
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="w-[80px]">Photo</TableHead>
              <TableHead>Employee Name & ID</TableHead>
              <TableHead>Position & Department</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>PRIME Level</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockEmployees.map((emp) => (
              <TableRow key={emp.id} className="hover:bg-slate-50/50">
                <TableCell>
                  <Avatar className="h-10 w-10 border">
                    <AvatarImage src={`https://picsum.photos/seed/${emp.id}/100/100`} />
                    <AvatarFallback>{emp.name.substring(0,2)}</AvatarFallback>
                  </Avatar>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-semibold text-sm">{emp.name}</span>
                    <span className="text-[10px] font-mono text-muted-foreground">{emp.id}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col text-sm">
                    <span>{emp.position}</span>
                    <span className="text-xs text-muted-foreground">{emp.department}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={emp.status === "Permanent" ? "default" : "secondary"} className="font-normal text-[10px]">
                    {emp.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <span className="text-xs font-medium">{emp.level}</span>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="cursor-pointer">
                        <FileText className="mr-2 h-4 w-4" /> View 201 File
                      </DropdownMenuItem>
                      <DropdownMenuItem className="cursor-pointer">
                        <Download className="mr-2 h-4 w-4" /> Service Record
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive cursor-pointer">
                        Archive Record
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="p-4 border-t flex items-center justify-between text-xs text-muted-foreground">
          <p>Showing 5 of 1,248 employees</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
