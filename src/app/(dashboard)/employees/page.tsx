
"use client";

import { useState, useEffect } from "react";
import { PageHeader } from "@/components/ui-custom/page-header";
import { EmployeeListToolbar } from "@/components/employees/employee-list-toolbar";
import { EmployeeTable } from "@/components/employees/employee-table";
import { EmployeeService } from "@/services/employee.service";
import { Employee, EmployeeFilter } from "@/types/employee.types";
import { useToast } from "@/hooks/use-toast";
import { AddEmployeeDialog } from "@/components/employees/add-employee-dialog";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState<EmployeeFilter>({});
  const { toast } = useToast();

  const loadEmployees = async () => {
    setIsLoading(true);
    try {
      const data = await EmployeeService.search(filters);
      setEmployees(data);
    } catch (error) {
      toast({ title: "Error", description: "Failed to load employees.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, [filters]);

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Personnel Directory" 
        subtitle="Manage institutional human resources and 201 records."
        actions={<AddEmployeeDialog onComplete={loadEmployees} />}
      />

      <EmployeeListToolbar 
        onSearch={(q) => setFilters(prev => ({ ...prev, query: q }))} 
        onFilterChange={(f) => setFilters(prev => ({ ...prev, ...f }))}
      />

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <EmployeeTable 
          employees={employees} 
          isLoading={isLoading} 
        />
      </div>
    </div>
  );
}
