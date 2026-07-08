
"use client";

import { LeaveCredit } from '@/types/leave.types';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function LeaveCreditsTable({ credits }: { credits: LeaveCredit[] }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <Table>
        <TableHeader className="bg-slate-50/50">
          <TableRow>
            <TableHead className="text-[10px] font-bold uppercase tracking-widest">Leave Type</TableHead>
            <TableHead className="text-[10px] font-bold uppercase tracking-widest text-center">Beginning</TableHead>
            <TableHead className="text-[10px] font-bold uppercase tracking-widest text-center">Earned</TableHead>
            <TableHead className="text-[10px] font-bold uppercase tracking-widest text-center">Used</TableHead>
            <TableHead className="text-[10px] font-bold uppercase tracking-widest text-center">Balance</TableHead>
            <TableHead className="text-right text-[10px] font-bold uppercase tracking-widest">Last Update</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {credits.map((c) => (
            <TableRow key={c.id} className="hover:bg-slate-50/50">
              <TableCell>
                <span className="text-sm font-bold text-slate-900">{c.leaveType.replace(/_/g, ' ')}</span>
              </TableCell>
              <TableCell className="text-center font-medium text-slate-500">{c.beginningBalance.toFixed(2)}</TableCell>
              <TableCell className="text-center font-bold text-success">+{c.earned.toFixed(2)}</TableCell>
              <TableCell className="text-center font-bold text-destructive">-{c.used.toFixed(2)}</TableCell>
              <TableCell className="text-center">
                 <Badge className="bg-primary text-white font-bold h-6 px-3">{c.remainingBalance.toFixed(2)}</Badge>
              </TableCell>
              <TableCell className="text-right text-xs text-slate-400 font-medium">{c.lastUpdated}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
