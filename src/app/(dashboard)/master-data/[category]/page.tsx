
"use client";

import { use, useState, useEffect } from "react";
import { PageHeader } from "@/components/ui-custom/page-header";
import { MasterDataToolbar } from "@/components/master-data/master-data-toolbar";
import { MasterDataTable } from "@/components/master-data/master-data-table";
import { getServiceByCategory } from "@/services/master-data.service";
import { MasterDataRecord } from "@/types/master-data.types";
import { useToast } from "@/hooks/use-toast";
import { AlertCircle } from "lucide-react";

export default function MasterDataCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = use(params);
  const [data, setData] = useState<MasterDataRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const service = getServiceByCategory(category);
  const title = category.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  const loadData = async () => {
    setIsLoading(true);
    try {
      const results = await service.search({ query: searchQuery });
      setData(results);
    } catch (error) {
      toast({ title: "Error", description: "Failed to load master data.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [category, searchQuery]);

  const handleEdit = (record: MasterDataRecord) => {
    toast({ title: "Module Locked", description: "Editing is disabled in prototype mode.", variant: "default" });
  };

  const handleDelete = async (id: string) => {
    toast({ title: "Security Policy", description: "Master Data deletion requires Administrator override.", variant: "destructive" });
  };

  return (
    <div className="space-y-6">
      <PageHeader 
        title={title} 
        subtitle={`Manage institutional reference data for ${title.toLowerCase()}.`}
      />

      <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 flex gap-3 items-start mb-6">
        <AlertCircle className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
        <div className="text-xs text-blue-800 space-y-1">
          <p className="font-bold uppercase tracking-wider">Single Source of Truth</p>
          <p>Changes to this reference list will affect all modules system-wide. Ensure data integrity when modifying codes.</p>
        </div>
      </div>

      <MasterDataToolbar 
        title={title}
        onSearch={setSearchQuery}
        onAdd={() => toast({ title: "Add Record", description: "Record creation wizard is coming soon." })}
        onRefresh={loadData}
      />

      <MasterDataTable 
        data={data} 
        isLoading={isLoading} 
        onEdit={handleEdit} 
        onDelete={handleDelete} 
      />
    </div>
  );
}
