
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
  ChevronDown,
  Info,
  Database,
  Archive,
  MoreVertical
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';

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
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      {/* Records Lifecycle Dashboard */}
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          <Database size={18} className="text-primary" />
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest font-headline">Registry Control Center</h2>
        </div>
        <div className="flex items-center gap-2">
           <Badge variant="outline" className="bg-success/5 text-success border-success/20 uppercase tracking-widest text-[9px] px-3 py-1">ISO 15489 Compliant</Badge>
        </div>
      </div>

      <DocumentDashboard stats={stats} />

      {/* Global Records Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
         <div className="bg-primary/5 border border-primary/10 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
               <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  <Archive size={20} />
               </div>
               <div>
                  <p className="text-xs font-bold text-slate-900">Archive Disposition</p>
                  <p className="text-[10px] text-slate-500">Run retention policies</p>
               </div>
            </div>
            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-primary"><ChevronDown size={16} /></Button>
         </div>
         <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
               <div className="h-10 w-10 bg-white border rounded-lg flex items-center justify-center text-slate-400">
                  <RefreshCw size={20} />
               </div>
               <div>
                  <p className="text-xs font-bold text-slate-900">Batch Verification</p>
                  <p className="text-[10px] text-slate-500">Verify multiple records</p>
               </div>
            </div>
            <Button variant="ghost" size="icon" className="text-slate-400"><ChevronDown size={16} /></Button>
         </div>
      </div>

      {/* Repository Filter & Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Search Record Number or Name..." 
            className="pl-10 h-10 border-slate-200"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Button variant="outline" size="sm" className="h-10 border-slate-200">
            <Filter className="mr-2 h-4 w-4" /> Records Filter
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-400 border border-slate-100 rounded-lg">
                <MoreVertical size={18} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={loadDocuments}><RefreshCw className="mr-2 h-4 w-4" /> Sync Registry</DropdownMenuItem>
              <DropdownMenuItem><Database className="mr-2 h-4 w-4" /> Re-index Folder</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="h-6 w-px bg-slate-200 mx-2 hidden md:block" />
          <Button className="h-10 bg-primary px-6">
            <FilePlus className="mr-2 h-4 w-4" /> Ingest Records
          </Button>
        </div>
      </div>

      {/* Category Accordion */}
      <div className="space-y-4">
        <Accordion type="multiple" defaultValue={[categories[0], categories[1]]} className="space-y-4">
          {categories.map((cat) => {
            const catDocs = documents.filter(d => d.category === cat);
            const verifiedCount = catDocs.filter(d => d.status === 'Verified').length;
            const isComplete = catDocs.length > 0 && verifiedCount === catDocs.length;

            return (
              <AccordionItem key={cat} value={cat} className="border bg-white rounded-xl shadow-sm overflow-hidden px-0">
                <AccordionTrigger className="hover:no-underline py-4 px-6 bg-slate-50/50">
                  <div className="flex items-center gap-4 w-full text-left">
                    <div className={cn(
                      "h-9 w-9 rounded-xl flex items-center justify-center shrink-0 transition-colors border shadow-sm",
                      isComplete ? "bg-success text-white border-success" : "bg-white text-slate-300 border-slate-200"
                    )}>
                      {isComplete ? <ShieldCheck size={20} /> : <Database size={20} />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-slate-700 tracking-tight">{cat}</span>
                        <Badge variant="outline" className="text-[10px] font-bold border-slate-200 text-slate-500 bg-white">
                          {catDocs.length} RECORDS
                        </Badge>
                      </div>
                      <div className="mt-1.5 flex items-center gap-3">
                         <div className="h-1.5 w-32 bg-slate-200 rounded-full overflow-hidden shadow-inner">
                            <div 
                              className="h-full bg-success transition-all" 
                              style={{ width: `${catDocs.length > 0 ? (verifiedCount / catDocs.length) * 100 : 0}%` }} 
                            />
                         </div>
                         <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
                            Compliance: {catDocs.length > 0 ? Math.round((verifiedCount / catDocs.length) * 100) : 0}%
                         </span>
                      </div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="p-6 pt-6">
                  {catDocs.length === 0 ? (
                    <div className="bg-slate-50/50 rounded-2xl p-12 border border-dashed flex flex-col items-center justify-center text-center">
                       <Database size={32} className="text-slate-200 mb-3" />
                       <p className="text-sm text-slate-500 font-bold">No records indexed for this lifecycle stage.</p>
                       <Button variant="link" size="sm" className="mt-1 text-primary h-auto p-0 font-bold uppercase tracking-widest text-[10px]">Index Required Document</Button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {catDocs.map(doc => (
                        <DocumentCard 
                          key={doc.id} 
                          document={doc} 
                          onUpload={() => {}} 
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
