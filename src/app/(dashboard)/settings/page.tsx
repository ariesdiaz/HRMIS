
"use client";

import { PageHeader } from "@/components/ui-custom/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <PageHeader 
        title="System Settings" 
        subtitle="Configure institutional parameters and system defaults."
      />

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="bg-slate-100 p-1 mb-8">
          <TabsTrigger value="general" className="px-8">General</TabsTrigger>
          <TabsTrigger value="institutional" className="px-8">Institutional</TabsTrigger>
          <TabsTrigger value="security" className="px-8">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card className="border-slate-200/60 shadow-sm">
            <CardHeader>
              <CardTitle>General Configuration</CardTitle>
              <CardDescription>Manage global system appearance and regional formats.</CardDescription>
            </CardHeader>
            <CardContent className="h-80 bg-slate-50/50 flex items-center justify-center border-t">
              <p className="text-slate-400 text-sm font-bold uppercase tracking-widest italic">Settings UI Placeholder</p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="institutional">
          <Card className="border-slate-200/60 shadow-sm">
            <CardHeader>
              <CardTitle>Office Information</CardTitle>
              <CardDescription>Update agency logos, names, and contact details.</CardDescription>
            </CardHeader>
            <CardContent className="h-80 bg-slate-50/50 flex items-center justify-center border-t">
              <p className="text-slate-400 text-sm font-bold uppercase tracking-widest italic">Institutional Data Placeholder</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card className="border-slate-200/60 shadow-sm">
            <CardHeader>
              <CardTitle>Security & Encryption</CardTitle>
              <CardDescription>Configure document encryption and MFA policies.</CardDescription>
            </CardHeader>
            <CardContent className="h-80 bg-slate-50/50 flex items-center justify-center border-t">
              <p className="text-slate-400 text-sm font-bold uppercase tracking-widest italic">Security Policy Placeholder</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
