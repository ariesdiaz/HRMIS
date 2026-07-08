
"use client";

import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Employee } from "@/types/employee.types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Eye, Edit, Printer, Loader2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { LookupService } from "@/services/lookup.service";

interface EmployeeTableProps {
  employees: Employee[];
  isLoading: boolean;
}

export function EmployeeTable({ employees, isLoading }: EmployeeTableProps) {
  const offices = LookupService.getOffices();
  const positions = LookupService.getPositions();

  if (isLoading) {
    return (
      <div className="h-96 flex flex-col items-center justify-center text-slate-400 gap-4">
        <Loader2 className="h-8 w-8 animate-spin" />
        <p className="text-sm font-medium">Loading employee data...</p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader className="bg-slate-50/50">
        <TableRow>
          <TableHead className="w-[100px]">ID Number</TableHead>
          <TableHead>Employee</TableHead>
          <TableHead>Office / Position</TableHead>
          <TableHead>Employment</TableHead>
          <TableHead>201 Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {employees.length === 0 ? (
          <TableRow>
            <TableCell colSpan={6} className="h-64 text-center text-slate-400">
              No employees found matching your criteria.
            </TableCell>
          </TableRow>
        ) : (
          employees.map((emp) => (
            <TableRow key={emp.id} className="group hover:bg-slate-50/80 transition-colors">
              <TableCell className="font-code text-xs font-bold text-slate-500">
                {emp.employeeNumber}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border border-slate-200 shadow-sm">
                    <AvatarImage src={`https://picsum.photos/seed/${emp.id}/100/100`} />
                    <AvatarFallback>{emp.firstName[0]}{emp.lastName[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-900 leading-tight">
                      {emp.lastName}, {emp.firstName}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter">
                      {emp.employmentStatus}
                    </span>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col text-sm">
                  <span className="font-semibold text-slate-700">
                    {offices.find(o => o.id === emp.officeId)?.code}
                  </span>
                  <span className="text-xs text-slate-500 line-clamp-1">
                    {positions.find(p => p.id === emp.positionId)?.title}
                  </span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col gap-1">
                  <Badge variant="outline" className="w-fit text-[10px] font-bold bg-slate-50 border-slate-200">
                    {emp.employmentType.replace(/_/g, ' ')}
                  </Badge>
                  <span className="text-[10px] text-slate-400 italic">Hired: {emp.dateHired}</span>
                </div>
              </TableCell>
              <TableCell className="w-[150px]">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[9px] font-bold text-slate-500">
                    <span>COMPLETION</span>
                    <span>{emp.completionRate}%</span>
                  </div>
                  <Progress value={emp.completionRate} className="h-1.5" />
                </div>
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 group-hover:text-primary">
                      <MoreHorizontal size={16} />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuLabel>Employee Actions</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href={`/employees/${emp.id}`}>
                        <Eye className="mr-2 h-4 w-4" /> View Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" /> Edit Details
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Printer className="mr-2 h-4 w-4" /> Print 201 Card
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive">
                      Deactivate Account
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
