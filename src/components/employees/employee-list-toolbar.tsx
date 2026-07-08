
"use client";

import { Search, Filter, FileUp, FileDown, RefreshCw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { EmployeeFilter } from "@/types/employee.types";

interface ToolbarProps {
  onSearch: (query: string) => void;
  onFilterChange: (filters: Partial<EmployeeFilter>) => void;
}

export function EmployeeListToolbar({ onSearch, onFilterChange }: ToolbarProps) {
  const [query, setQuery] = useState("");

  return (
    <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
      <div className="relative w-full md:w-96">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <Input 
          placeholder="Quick search by name or ID..." 
          className="pl-10 h-10" 
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            onSearch(e.target.value);
          }}
        />
      </div>

      <div className="flex items-center gap-2 w-full md:w-auto">
        <Button variant="outline" size="sm" className="h-10 px-4">
          <Filter className="mr-2 h-4 w-4" /> Advanced Filters
        </Button>
        
        <div className="h-6 w-px bg-slate-200 mx-2 hidden md:block" />

        <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-500">
          <RefreshCw size={18} />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-10">
              <FileDown className="mr-2 h-4 w-4" /> Export
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Export Options</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem>Export as CSV</DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem>Export as Excel</DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem>Export for Payroll</DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button variant="outline" size="sm" className="h-10">
          <FileUp className="mr-2 h-4 w-4" /> Import
        </Button>
      </div>
    </div>
  );
}
