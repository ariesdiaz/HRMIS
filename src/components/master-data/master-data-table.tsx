
"use client";

import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { MasterDataRecord } from "@/types/master-data.types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, MoreVertical, ToggleLeft, ToggleRight } from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

interface TableProps {
  data: MasterDataRecord[];
  onEdit: (record: MasterDataRecord) => void;
  onDelete: (id: string) => void;
  isLoading: boolean;
}

export function MasterDataTable({ data, onEdit, onDelete, isLoading }: TableProps) {
  if (isLoading) {
    return <div className="h-64 flex items-center justify-center text-slate-400 font-medium">Loading records...</div>;
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <Table>
        <TableHeader className="bg-slate-50/50">
          <TableRow>
            <TableHead className="w-[100px]">Code</TableHead>
            <TableHead>Name</TableHead>
            <TableHead className="hidden md:table-cell">Description</TableHead>
            <TableHead className="w-[100px] text-center">Order</TableHead>
            <TableHead className="w-[100px] text-center">Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="h-48 text-center text-slate-400">No records found.</TableCell>
            </TableRow>
          ) : (
            data.map((record) => (
              <TableRow key={record.id} className="hover:bg-slate-50/50 transition-colors">
                <TableCell className="font-code text-xs font-bold text-slate-600">{record.code}</TableCell>
                <TableCell className="font-semibold text-slate-900">{record.name}</TableCell>
                <TableCell className="text-xs text-slate-500 hidden md:table-cell max-w-xs truncate">{record.description || record.remarks || '---'}</TableCell>
                <TableCell className="text-center text-xs font-medium text-slate-400">{record.sortOrder}</TableCell>
                <TableCell className="text-center">
                  <Badge className={record.status === 'Active' ? 'bg-success text-white' : 'bg-slate-200 text-slate-500'}>
                    {record.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-primary">
                        <MoreVertical size={16} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuItem onClick={() => onEdit(record)}>
                        <Edit className="mr-2 h-4 w-4" /> Edit Record
                      </DropdownMenuItem>
                      <DropdownMenuItem className={record.status === 'Active' ? 'text-warning' : 'text-success'}>
                        {record.status === 'Active' ? <ToggleLeft className="mr-2 h-4 w-4" /> : <ToggleRight className="mr-2 h-4 w-4" />}
                        {record.status === 'Active' ? 'Deactivate' : 'Activate'}
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive" onClick={() => onDelete(record.id)}>
                        <Trash2 className="mr-2 h-4 w-4" /> Delete Permanently
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
