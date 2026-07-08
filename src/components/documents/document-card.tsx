
"use client";

import { useState } from 'react';
import { EmployeeDocument, DocumentStatus } from '@/types/document.types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  FileText, 
  MoreVertical, 
  Upload, 
  Eye, 
  Download, 
  History, 
  Trash2, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  ShieldCheck,
  AlertTriangle,
  Lock
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from '@/lib/utils';
import { RecordDetailsDialog } from '@/components/records/record-details-dialog';
import { RecordService } from '@/services/record.service';

interface DocumentCardProps {
  document: EmployeeDocument;
  onUpload: (doc: EmployeeDocument) => void;
}

export function DocumentCard({ document, onUpload }: DocumentCardProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const metadata = RecordService.getMockMetadata(document.id);

  const statusConfig: Record<DocumentStatus, { color: string, icon: any, label: string }> = {
    'Verified': { color: 'bg-success/10 text-success border-success/20', icon: ShieldCheck, label: 'Verified' },
    'Missing': { color: 'bg-slate-100 text-slate-400 border-slate-200', icon: AlertCircle, label: 'Missing' },
    'Pending_Upload': { color: 'bg-amber-50 text-amber-600 border-amber-200', icon: Upload, label: 'Pending Upload' },
    'Uploaded': { color: 'bg-blue-50 text-blue-600 border-blue-200', icon: FileText, label: 'Uploaded' },
    'Pending_Verification': { color: 'bg-purple-50 text-purple-600 border-purple-200', icon: Clock, label: 'Pending Verification' },
    'Expired': { color: 'bg-destructive/10 text-destructive border-destructive/20', icon: AlertTriangle, label: 'Expired' },
    'Expiring_Soon': { color: 'bg-orange-50 text-orange-600 border-orange-200', icon: AlertTriangle, label: 'Expiring Soon' },
    'Rejected': { color: 'bg-destructive/10 text-destructive border-destructive/20', icon: AlertCircle, label: 'Rejected' },
    'Archived': { color: 'bg-slate-100 text-slate-500 border-slate-200', icon: History, label: 'Archived' },
  };

  const config = statusConfig[document.status];
  const StatusIcon = config.icon;

  return (
    <>
      <Card className={cn(
        "group transition-all duration-200 hover:shadow-md border-slate-200 overflow-hidden",
        document.status === 'Missing' && "border-dashed opacity-70"
      )}>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className={cn(
                "p-2.5 rounded-lg shrink-0 transition-colors",
                document.status === 'Verified' ? "bg-success/10 text-success" : "bg-slate-50 text-slate-400 group-hover:bg-slate-100"
              )}>
                <FileText size={20} />
              </div>
              <div className="overflow-hidden">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-slate-900 truncate">
                    {document.name}
                  </h4>
                  {document.isRequired && (
                    <span className="h-1.5 w-1.5 rounded-full bg-destructive shrink-0" title="Required Document" />
                  )}
                </div>
                <p className="text-[10px] font-code text-slate-400 font-bold uppercase mt-0.5">
                  {metadata.recordNumber}
                </p>
              </div>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 shrink-0">
                  <MoreVertical size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {document.status === 'Missing' ? (
                  <DropdownMenuItem onClick={() => onUpload(document)}>
                    <Upload className="mr-2 h-4 w-4" /> Upload Document
                  </DropdownMenuItem>
                ) : (
                  <>
                    <DropdownMenuItem onClick={() => setDetailsOpen(true)}>
                      <Eye className="mr-2 h-4 w-4" /> Record Explorer
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Download className="mr-2 h-4 w-4" /> Download File
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onUpload(document)}>
                      <Upload className="mr-2 h-4 w-4" /> Replace Version
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setDetailsOpen(true)}>
                      <History className="mr-2 h-4 w-4" /> Audit Timeline
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" /> Request Deletion
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <Badge className={cn("px-2 py-0.5 text-[9px] font-bold flex items-center gap-1.5 border uppercase tracking-tighter", config.color)}>
              <StatusIcon size={10} />
              {config.label.replace('_', ' ')}
            </Badge>
            
            <div className="text-[9px] text-right flex items-center gap-2">
              {document.status !== 'Missing' && (
                <>
                  <Badge variant="outline" className={cn("px-1.5 h-4 border-slate-100 bg-slate-50 text-slate-400", RecordService.getConfidentialityColor(metadata.confidentiality))}>
                    <Lock size={8} className="mr-1" /> {metadata.confidentiality[0]}
                  </Badge>
                  <span className="text-slate-500 font-bold">
                    v{document.version}
                  </span>
                </>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <RecordDetailsDialog 
        document={document} 
        open={detailsOpen} 
        onOpenChange={setDetailsOpen} 
      />
    </>
  );
}
