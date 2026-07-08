
"use client";

import { PageHeader } from "@/components/ui-custom/page-header";
import { Button } from "@/components/ui/button";
import { UserPlus, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function UserManagementPage() {
  return (
    <div className="space-y-8">
      <PageHeader 
        title="User Management" 
        subtitle="Manage system access and institutional roles."
        actions={
          <Button className="h-9 bg-primary">
            <UserPlus className="mr-2 h-4 w-4" /> Add System User
          </Button>
        }
      />

      <Card className="border-slate-200/60 shadow-sm">
        <CardContent className="p-12 text-center h-[500px] flex flex-col items-center justify-center">
          <div className="bg-primary/5 p-6 rounded-full mb-6">
            <Shield className="h-16 w-12 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 font-headline">RBAC Placeholder</h2>
          <p className="text-slate-500 max-w-md mt-2 text-sm leading-relaxed">
            Role-Based Access Control module implementation placeholder. Define roles and permissions for HR staff, auditors, and administrators.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
