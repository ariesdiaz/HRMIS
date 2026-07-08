
"use client";

import { PageHeader } from "@/components/ui-custom/page-header";
import { Button } from "@/components/ui/button";
import { Upload, FolderPlus, Search, Filter, ShieldCheck, FileText, LayoutGrid, Clock, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";

export default function DocumentsPage() {
  return (
    <div className="space-y-8">
      <PageHeader 
        title="Institutional Document Repository" 
        subtitle="Global access to digitized personnel records and compliance tracking."
        actions={
          <>
            <Button variant="outline" size="sm" className="h-10 px-4">
              <FolderPlus className="mr-2 h-4 w-4" /> Archive Setup
            </Button>
            <Button className="h-10 bg-primary px-6">
              <Upload className="mr-2 h-4 w-4" /> Global Upload
            </Button>
          </>
        }
      />

      {/* Global Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-primary shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Indexed Files</p>
                <p className="text-3xl font-bold text-slate-900 font-headline mt-1">24,512</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl text-primary">
                <FileText size={20} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-success shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Verified 201 Files</p>
                <p className="text-3xl font-bold text-slate-900 font-headline mt-1">92.4%</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl text-success">
                <ShieldCheck size={20} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-orange-500 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Expiring Docs</p>
                <p className="text-3xl font-bold text-slate-900 font-headline mt-1">154</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl text-orange-500">
                <Clock size={20} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-destructive shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Missing Required</p>
                <p className="text-3xl font-bold text-slate-900 font-headline mt-1">42</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl text-destructive">
                <AlertTriangle size={20} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-white p-1 rounded-xl shadow-sm border overflow-hidden">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 border-b">
           <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input placeholder="Search global archives by name or file content..." className="pl-10 h-10" />
           </div>
           <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="h-10"><Filter size={16} className="mr-2" /> All Filters</Button>
           </div>
        </div>
        
        <div className="p-12 text-center flex flex-col items-center justify-center min-h-[400px] bg-slate-50/50">
          <div className="bg-white p-6 rounded-2xl border shadow-sm mb-6">
            <LayoutGrid size={48} className="text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Archive Browser Interface</h3>
          <p className="text-slate-500 max-w-sm mt-2 leading-relaxed text-sm">
            Please use the <strong>Personnel Master</strong> module and select an individual employee to view their specific Digital 201 Folder. This global browser is currently being optimized for high-density document retrieval.
          </p>
          <Button asChild className="mt-8 bg-primary">
            <Link href="/employees">Go to Personnel Master</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
