
"use client";

import { PageHeader } from "@/components/ui-custom/page-header";
import { Button } from "@/components/ui/button";
import { Plus, Download, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

export default function EmployeesPage() {
  return (
    <div className="space-y-8">
      <PageHeader 
        title="Personnel Management" 
        subtitle="Manage employee masterfiles and service records."
        actions={
          <>
            <Button variant="outline" size="sm" className="h-9">
              <Download className="mr-2 h-4 w-4" /> Export CSV
            </Button>
            <Button className="h-9 bg-primary">
              <Plus className="mr-2 h-4 w-4" /> New Employee
            </Button>
          </>
        }
      />

      <Card className="border-slate-200/60 shadow-sm">
        <div className="p-4 border-b bg-slate-50/30 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input placeholder="Search by name, ID, or position..." className="pl-10 h-10" />
          </div>
          <Button variant="outline" size="sm" className="h-10 px-6">
            <Filter className="mr-2 h-4 w-4" /> Advanced Filter
          </Button>
        </div>
        <CardContent className="p-0">
          <div className="h-[400px] flex flex-col items-center justify-center text-center p-12">
            <div className="bg-slate-100 p-4 rounded-full mb-4">
              <Search className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="font-bold text-slate-900">Enterprise Data Table Placeholder</h3>
            <p className="text-slate-500 text-sm max-w-sm mt-1">
              Connect a data source to populate the employee listing.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
