
"use client";

import { 
  Activity, 
  Search, 
  Filter, 
  Download, 
  User, 
  Database, 
  ShieldCheck,
  Eye,
  Trash2,
  Edit3
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const auditLogs = [
  { id: "LOG-9821", user: "Juan Dela Cruz", role: "HR_Admin", action: "Updated 201 File", module: "Employees", timestamp: "2024-10-14 14:22:01", status: "Success", ip: "192.168.1.42" },
  { id: "LOG-9822", user: "Maria Santos", role: "Supervisor", action: "Approved IPCR", module: "SPMS", timestamp: "2024-10-14 14:15:33", status: "Success", ip: "10.0.4.12" },
  { id: "LOG-9823", user: "System_Service", role: "System", action: "Calculated Leave Credits", module: "Leaves", timestamp: "2024-10-14 13:00:00", status: "Success", ip: "::1" },
  { id: "LOG-9824", user: "Unknown", role: "Guest", action: "Failed Login Attempt", module: "Auth", timestamp: "2024-10-14 12:45:12", status: "Failure", ip: "203.111.92.11" },
];

export default function AuditTrail() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-primary font-headline">Institutional Memory Vault</h1>
          <p className="text-muted-foreground mt-1">Immutable audit trails for system transparency (RA 10173 Compliance)</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export Audit Log
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground uppercase font-bold">Total Logs (24h)</p>
            <p className="text-2xl font-bold mt-1">1,428</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground uppercase font-bold">Security Flags</p>
            <p className="text-2xl font-bold mt-1 text-red-600">3</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground uppercase font-bold">Admin Actions</p>
            <p className="text-2xl font-bold mt-1 text-blue-600">84</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground uppercase font-bold">Storage Health</p>
            <p className="text-2xl font-bold mt-1 text-green-600">Optimal</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>System-Wide Audit Log</CardTitle>
            <CardDescription>Persistent identifiers using 'Source Code Pro' for technical precision.</CardDescription>
          </div>
          <div className="flex gap-2">
            <div className="relative w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search logs..." className="pl-9 h-9" />
            </div>
            <Button variant="outline" size="sm">
              <Filter size={16} className="mr-2" /> Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead>Log ID</TableHead>
                <TableHead>Personnel & Role</TableHead>
                <TableHead>Action & Module</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Origin IP</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {auditLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="font-code text-[10px] text-muted-foreground">{log.id}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold">{log.user}</span>
                      <span className="text-[10px] text-muted-foreground">{log.role}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-xs font-medium">{log.action}</span>
                      <Badge variant="outline" className="text-[9px] w-fit mt-1">{log.module}</Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs">{log.timestamp}</TableCell>
                  <TableCell>
                    <Badge className={log.status === "Success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}>
                      {log.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-code text-[10px]">{log.ip}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
