
"use client";

import { PageHeader } from "@/components/ui-custom/page-header";
import { Button } from "@/components/ui/button";
import { Upload, FolderPlus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function DocumentsPage() {
  return (
    <div className="space-y-8">
      <PageHeader 
        title="Digital 201 Folder" 
        subtitle="Secure repository for digitized personnel documents."
        actions={
          <>
            <Button variant="outline" size="sm" className="h-9">
              <FolderPlus className="mr-2 h-4 w-4" /> New Category
            </Button>
            <Button className="h-9 bg-primary">
              <Upload className="mr-2 h-4 w-4" /> Upload Document
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="border-slate-200/60 hover:shadow-md transition-all cursor-pointer group">
            <CardContent className="p-6">
              <div className="h-40 bg-slate-50 rounded-lg border border-dashed flex items-center justify-center mb-4 group-hover:bg-slate-100/50 transition-colors">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Document Category {i}</p>
              </div>
              <h3 className="font-bold text-slate-900">Service Records Section</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed italic">
                Archives of historical service records for verified personnel.
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
