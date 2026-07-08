
"use client";

import { PageHeader } from "@/components/ui-custom/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Globe, Shield, Layout, Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <PageHeader 
        title="System Settings" 
        subtitle="Configure institutional parameters and system defaults."
      />

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="bg-slate-100 p-1 mb-8">
          <TabsTrigger value="general" className="px-8 flex items-center gap-2">
            <Layout size={14} /> General
          </TabsTrigger>
          <TabsTrigger value="institutional" className="px-8 flex items-center gap-2">
            <Globe size={14} /> Institutional
          </TabsTrigger>
          <TabsTrigger value="security" className="px-8 flex items-center gap-2">
            <Shield size={14} /> Security
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card className="border-slate-200/60 shadow-sm">
            <CardHeader>
              <CardTitle>Display & Regional</CardTitle>
              <CardDescription>Manage how the system looks and presents information.</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                <div className="space-y-0.5">
                  <Label className="text-base">System Dark Mode</Label>
                  <p className="text-sm text-slate-500">Toggle dark theme for night shifts.</p>
                </div>
                <Switch />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <div className="space-y-2">
                  <Label>Language Preference</Label>
                  <Select defaultValue="en-PH">
                    <SelectTrigger>
                      <SelectValue placeholder="Select Language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en-PH">English (Philippines)</SelectItem>
                      <SelectItem value="tl-PH">Tagalog / Filipino</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>System Timezone</Label>
                  <Select defaultValue="GMT+8">
                    <SelectTrigger>
                      <SelectValue placeholder="Select Timezone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="GMT+8">Asia/Manila (GMT+8)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="institutional">
          <Card className="border-slate-200/60 shadow-sm">
            <CardHeader>
              <CardTitle>Office Information</CardTitle>
              <CardDescription>Update agency branding and identification.</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Application Name</Label>
                  <Input defaultValue="GHRMIS Prime" />
                </div>
                <div className="space-y-2">
                  <Label>Office Name</Label>
                  <Input defaultValue="Department of the Interior and Local Government" />
                </div>
              </div>
              <div className="space-y-2 pt-4">
                <Label>Official Seal / Logo URL</Label>
                <Input placeholder="https://example.gov.ph/seal.png" />
              </div>
              <div className="flex justify-end pt-4">
                <Button className="bg-primary">Save Branding</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card className="border-slate-200/60 shadow-sm border-t-4 border-t-destructive">
            <CardHeader>
              <CardTitle>Global Security Policy</CardTitle>
              <CardDescription>Administrative security controls and encryption standards.</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base font-bold">Enforce MFA</Label>
                    <p className="text-sm text-slate-500">Require multi-factor for all personnel.</p>
                  </div>
                  <Switch checked disabled />
                </div>
                <div className="flex items-center justify-between border-t pt-4">
                  <div className="space-y-0.5">
                    <Label className="text-base font-bold">201 File Encryption</Label>
                    <p className="text-sm text-slate-500">Enable AES-256 for all stored documents.</p>
                  </div>
                  <Switch checked disabled />
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg text-xs text-slate-400 italic">
                Security policies are managed by the Central IT Division and cannot be overridden by unit managers.
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
