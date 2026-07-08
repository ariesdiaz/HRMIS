
"use client";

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
  AlertTriangle
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from '@/lib/utils';

interface DocumentCardProps {
  document: EmployeeDocument;
  onUpload: (doc: EmployeeDocument) => void;
  onPreview: (doc: EmployeeDocument) => void;
}

export function DocumentCard({ document, onUpload, onPreview }: DocumentCardProps) {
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
                  <Badge variant="outline" className="h-4 px-1.5 text-[8px] font-bold text-destructive border-destructive/20 uppercase tracking-tighter shrink-0">
                    Required
                  </Badge>
                )}
              </div>
              <p className="text-[10px] text-slate-500 font-medium uppercase mt-0.5">
                {document.category}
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
                  <DropdownMenuItem onClick={() => onPreview(document)}>
                    <Eye className="mr-2 h-4 w-4" /> View Details
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Download className="mr-2 h-4 w-4" /> Download File
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onUpload(document)}>
                    <Upload className="mr-2 h-4 w-4" /> Replace Version
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <History className="mr-2 h-4 w-4" /> Version History
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    <Trash2 className="mr-2 h-4 w-4" /> Delete Permanently
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <Badge className={cn("px-2 py-0.5 text-[10px] font-bold flex items-center gap-1.5 border", config.color)}>
            <StatusIcon size={12} />
            {config.label}
          </Badge>
          
          <div className="text-[10px] text-right">
            {document.status === 'Missing' ? (
              <span className="text-slate-400 italic">Not yet provided</span>
            ) : (
              <span className="text-slate-500 font-medium">
                v{document.version} • {document.uploadedDate}
              </span>
            )}
          </div>
        </div>

        {document.expirationDate && (
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Expiration</span>
            <span className={cn(
              "text-[10px] font-bold",
              document.status === 'Expired' ? "text-destructive" : 
              document.status === 'Expiring_Soon' ? "text-orange-600" : "text-slate-600"
            )}>
              {document.expirationDate}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
