
"use client";

import { useState, useEffect } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription 
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { EmployeeDocument } from '@/types/document.types';
import { RecordService } from '@/services/record.service';
import { AuditEntry, RecordVersion, RecordMetadata } from '@/types/record.types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  ShieldCheck, 
  History, 
  FileSearch, 
  Lock, 
  Calendar, 
  ArrowRightLeft,
  Database,
  QrCode,
  Download,
  Printer
} from 'lucide-react';
import { RecordAuditTimeline } from './record-audit-timeline';
import { ScrollArea } from '@/components/ui/scroll-area';

interface RecordDetailsProps {
  document: EmployeeDocument;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function RecordDetailsDialog({ document, open, onOpenChange }: RecordDetailsProps) {
  const [metadata] = useState<RecordMetadata>(RecordService.getMockMetadata(document.id));
  const [audit, setAudit] = useState<AuditEntry[]>([]);
  const [versions, setVersions] = useState<RecordVersion[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (open) {
      const load = async () => {
        setIsLoading(true);
        const [auditData, versionData] = await Promise.all([
          RecordService.getAuditHistory(document.id),
          RecordService.getVersions(document.id)
        ]);
        setAudit(auditData);
        setVersions(versionData);
        setIsLoading(false);
      };
      load();
    }
  }, [open, document.id]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 overflow-hidden flex flex-col">
        <DialogHeader className="p-6 bg-slate-50 border-b">
          <div className="flex items-start justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="font-code text-[10px] font-bold border-primary/20 text-primary">
                  {metadata.recordNumber}
                </Badge>
                <Badge className={RecordService.getConfidentialityColor(metadata.confidentiality)}>
                  <Lock size={10} className="mr-1" /> {metadata.confidentiality.replace('_', ' ')}
                </Badge>
              </div>
              <DialogTitle className="text-xl font-bold font-headline">{document.name}</DialogTitle>
              <DialogDescription className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                Records Classification: {metadata.classification} • Code: {metadata.documentCode}
              </DialogDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="h-9"><Printer size={16} className="mr-2" /> Label</Button>
              <Button className="h-9 bg-primary"><Download size={16} className="mr-2" /> Download v{document.version}</Button>
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
          <div className="w-full md:w-64 bg-slate-50/50 border-r p-6 space-y-8">
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Lifecycle Status</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">Retention</span>
                  <span className="text-xs font-bold text-slate-900">{metadata.retention.retentionPeriod} {metadata.retention.retentionUnit}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">Disposition</span>
                  <Badge variant="secondary" className="text-[10px] font-bold bg-white">{metadata.retention.dispositionMethod}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">Due Date</span>
                  <span className="text-xs font-bold text-orange-600">{metadata.dispositionDate}</span>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-200">
               <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Record Identifier</h4>
               <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col items-center">
                  <QrCode size={100} className="text-slate-300 mb-2" />
                  <span className="text-[9px] font-code text-slate-400">ID: {document.id}</span>
               </div>
            </div>
          </div>

          <Tabs defaultValue="overview" className="flex-1 flex flex-col overflow-hidden">
            <div className="px-6 border-b bg-white">
              <TabsList className="bg-transparent h-12 gap-6">
                <TabsTrigger value="overview" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 font-bold text-xs h-12">Overview</TabsTrigger>
                <TabsTrigger value="versions" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 font-bold text-xs h-12">Versions ({versions.length})</TabsTrigger>
                <TabsTrigger value="audit" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 font-bold text-xs h-12">Audit History</TabsTrigger>
              </TabsList>
            </div>

            <ScrollArea className="flex-1 p-6">
              <TabsContent value="overview" className="mt-0 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h5 className="text-xs font-bold text-slate-900 border-l-4 border-primary pl-3">Metadata Registry</h5>
                    <div className="space-y-4 bg-slate-50 p-4 rounded-xl">
                       <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                         <span className="text-[10px] text-slate-400 uppercase">Uploaded By</span>
                         <span className="text-[10px] font-bold text-slate-700">{document.uploadedBy || 'N/A'}</span>
                         <span className="text-[10px] text-slate-400 uppercase">Verified By</span>
                         <span className="text-[10px] font-bold text-slate-700">{document.verifiedBy || 'N/A'}</span>
                         <span className="text-[10px] text-slate-400 uppercase">Issue Date</span>
                         <span className="text-[10px] font-bold text-slate-700">{document.issueDate || 'N/A'}</span>
                         <span className="text-[10px] text-slate-400 uppercase">Last Registry Sync</span>
                         <span className="text-[10px] font-bold text-slate-700">{document.lastUpdated}</span>
                       </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h5 className="text-xs font-bold text-slate-900 border-l-4 border-primary pl-3">Policy Basis</h5>
                    <div className="bg-slate-50 p-4 rounded-xl space-y-2">
                       <p className="text-[10px] font-bold text-slate-700">{metadata.retention.legalBasis}</p>
                       <p className="text-[10px] text-slate-500 leading-relaxed italic">
                         "This record is subject to government disposition protocols. Unauthorized destruction is a violation of RA 9470."
                       </p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="versions" className="mt-0">
                <div className="space-y-4">
                  {versions.map(v => (
                    <div key={v.id} className={cn(
                      "p-4 rounded-xl border transition-all flex items-center justify-between gap-4",
                      v.isCurrent ? "bg-primary/5 border-primary/20 shadow-sm" : "bg-white hover:bg-slate-50"
                    )}>
                      <div className="flex items-center gap-4">
                         <div className={cn(
                           "h-10 w-10 rounded-lg flex items-center justify-center font-bold text-sm",
                           v.isCurrent ? "bg-primary text-white" : "bg-slate-100 text-slate-400"
                         )}>
                           v{v.versionNumber}
                         </div>
                         <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-slate-900">Version {v.versionNumber}</span>
                              {v.isCurrent && <Badge className="bg-success text-[8px] uppercase tracking-tighter h-4">Active</Badge>}
                            </div>
                            <p className="text-[10px] text-slate-500 mt-0.5">Uploaded on {v.uploadedDate} by {v.uploadedBy}</p>
                         </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-medium text-slate-400 mr-2">{(v.fileSize / 1024).toFixed(1)} KB</span>
                        <Button variant="ghost" size="icon" className="h-8 w-8"><Download size={14} /></Button>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="audit" className="mt-0">
                <RecordAuditTimeline entries={audit} />
              </TabsContent>
            </ScrollArea>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
