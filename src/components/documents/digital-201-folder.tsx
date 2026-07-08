
"use client";

import { useState, useEffect } from 'react';
import { EmployeeDocument, DocumentStats } from '@/types/document.types';
import { DocumentService } from '@/services/document.service';
import { DocumentDashboard } from './document-dashboard';
import { DocumentCard } from './document-card';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Search, 
  Filter, 
  FilePlus, 
  RefreshCw, 
  ShieldCheck,
  LayoutGrid,
  ListCheck,
  ChevronDown,
  Info
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

interface Digital201FolderProps {
  employeeId: string;
}

export function Digital201Folder({ employeeId }: Digital201FolderProps) {
  const [documents, setDocuments] = useState<EmployeeDocument[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const categories = DocumentService.getCategories();

  const loadDocuments = async () => {
    setIsLoading(true);
    try {
      const data = await DocumentService.getByEmployee(employeeId);
      setDocuments(data);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, [employeeId]);

  const stats = DocumentService.getStats(documents);

  if (isLoading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-48 w-full rounded-2xl" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => <Skeleton key={i} className="h-40 rounded-xl" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Overview Stats */}
      <DocumentDashboard stats={stats} />

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Search specific document..." 
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Button variant="outline" size="sm" className="h-10">
            <Filter className="mr-2 h-4 w-4" /> Filters
          </Button>
          <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-400" onClick={loadDocuments}>
            <RefreshCw size={18} />
          </Button>
          <div className="h-6 w-px bg-slate-200 mx-2 hidden md:block" />
          <Button className="h-10 bg-primary">
            <FilePlus className="mr-2 h-4 w-4" /> Bulk Upload
          </Button>
        </div>
      </div>

      {/* Category List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="font-bold text-slate-900 font-headline uppercase tracking-widest text-xs flex items-center gap-2">
            <LayoutGrid size={14} className="text-primary" /> 
            Document Categories
          </h3>
          <span className="text-[10px] font-bold text-slate-400">{categories.length} SECTIONS</span>
        </div>

        <Accordion type="multiple" defaultValue={[categories[0], categories[1], categories[2]]} className="space-y-4">
          {categories.map((cat) => {
            const catDocs = documents.filter(d => d.category === cat);
            const verifiedCount = catDocs.filter(d => d.status === 'Verified').length;
            const isComplete = catDocs.length > 0 && verifiedCount === catDocs.length;

            return (
              <AccordionItem key={cat} value={cat} className="border bg-white rounded-xl shadow-sm overflow-hidden px-0 px-6">
                <AccordionTrigger className="hover:no-underline py-4">
                  <div className="flex items-center gap-4 w-full text-left">
                    <div className={cn(
                      "h-8 w-8 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                      isComplete ? "bg-success/10 text-success" : "bg-slate-50 text-slate-400"
                    )}>
                      {isComplete ? <ShieldCheck size={18} /> : <ChevronDown size={18} />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-slate-700">{cat}</span>
                        <Badge variant="outline" className="text-[10px] font-bold border-slate-100 text-slate-400 bg-slate-50">
                          {catDocs.length} DOCS
                        </Badge>
                      </div>
                      <div className="mt-1 flex items-center gap-3">
                         <div className="h-1 w-24 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-success transition-all" 
                              style={{ width: `${catDocs.length > 0 ? (verifiedCount / catDocs.length) * 100 : 0}%` }} 
                            />
                         </div>
                         <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
                            {verifiedCount} Verified
                         </span>
                      </div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pt-2">
                  {catDocs.length === 0 ? (
                    <div className="bg-slate-50/50 rounded-lg p-8 border border-dashed flex flex-col items-center justify-center text-center">
                       <Info size={24} className="text-slate-300 mb-2" />
                       <p className="text-xs text-slate-500 font-medium">No documents required for this category yet.</p>
                       <Button variant="link" size="sm" className="mt-1 text-primary h-auto p-0">Add Required Document</Button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {catDocs.map(doc => (
                        <DocumentCard 
                          key={doc.id} 
                          document={doc} 
                          onUpload={() => {}} 
                          onPreview={() => {}} 
                        />
                      ))}
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </div>
  );
}
