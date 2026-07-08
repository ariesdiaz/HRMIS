
"use client";

import { Search, Plus, RefreshCw, FileUp, FileDown, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface ToolbarProps {
  onSearch: (q: string) => void;
  onAdd: () => void;
  onRefresh: () => void;
  title: string;
}

export function MasterDataToolbar({ onSearch, onAdd, onRefresh, title }: ToolbarProps) {
  return (
    <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
      <div className="relative w-full md:w-96">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <Input 
          placeholder={`Search ${title.toLowerCase()}...`} 
          className="pl-10 h-10" 
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>

      <div className="flex items-center gap-2 w-full md:w-auto">
        <Button variant="ghost" size="icon" onClick={onRefresh} className="h-10 w-10 text-slate-500 hover:text-primary">
          <RefreshCw size={18} />
        </Button>
        
        <div className="h-6 w-px bg-slate-200 mx-1 hidden md:block" />

        <Button variant="outline" size="sm" className="h-10 px-4">
          <FileDown className="mr-2 h-4 w-4" /> Export
        </Button>

        <Button className="h-10 bg-primary px-6" onClick={onAdd}>
          <Plus className="mr-2 h-4 w-4" /> New Record
        </Button>
      </div>
    </div>
  );
}
