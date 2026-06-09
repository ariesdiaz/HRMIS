
"use client";

import { 
  CalendarDays, 
  Clock, 
  FileText, 
  Plus, 
  CheckCircle2, 
  XCircle,
  AlertCircle,
  History,
  Info
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const leaveBalances = [
  { type: "Vacation Leave", balance: 18.5, total: 30, color: "bg-blue-600" },
  { type: "Sick Leave", balance: 12.0, total: 30, color: "bg-green-600" },
  { type: "Forced Leave", balance: 5, total: 5, color: "bg-amber-600" },
  { type: "Special Privilege", balance: 3, total: 3, color: "bg-purple-600" },
];

const pendingRequests = [
  { id: 1, type: "Vacation Leave", dates: "Oct 20-22, 2024", days: 3, status: "Pending Supervisor" },
  { id: 2, type: "Sick Leave", dates: "Oct 12, 2024", days: 1, status: "Approved" },
];

export default function LeaveManagement() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-primary font-headline">Statutory Leave Engine</h1>
          <p className="text-muted-foreground mt-1">Automated credit tracking aligned with CSC MC No. 02 s. 2012</p>
        </div>
        <Button className="bg-accent hover:bg-accent/90">
          <Plus className="mr-2 h-4 w-4" /> Apply for Leave
        </Button>
      </div>

      <Alert variant="default" className="bg-blue-50 border-blue-100 text-blue-800">
        <Info className="h-4 w-4" />
        <AlertTitle className="font-bold">Monetization Period Active</AlertTitle>
        <AlertDescription>
          Eligible personnel can now apply for leave monetization. Minimum balance of 15 days VL required.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {leaveBalances.map((item) => (
          <Card key={item.type}>
            <CardContent className="pt-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">{item.type}</p>
                  <p className="text-3xl font-bold mt-1">{item.balance}</p>
                </div>
                <div className={`p-2 rounded-lg ${item.color} text-white`}>
                  <CalendarDays size={18} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>Available Balance</span>
                  <span>{item.total} Max</span>
                </div>
                <Progress value={(item.balance / item.total) * 100} className="h-1.5" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Recent Leave History</CardTitle>
            <CardDescription>Track the status of your recent applications.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingRequests.map((req) => (
                <div key={req.id} className="flex items-center justify-between p-4 border rounded-xl bg-white shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-full ${req.status === "Approved" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}>
                      {req.status === "Approved" ? <CheckCircle2 size={20} /> : <Clock size={20} />}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{req.type}</p>
                      <p className="text-xs text-muted-foreground">{req.dates} • {req.days} Day(s)</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant={req.status === "Approved" ? "default" : "secondary"}>
                      {req.status}
                    </Badge>
                    <Button variant="ghost" size="sm">Details</Button>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full">
                <History className="mr-2 h-4 w-4" /> View Full Ledger
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Special Leave Types</CardTitle>
              <CardDescription>Available statutory benefits</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs p-2 hover:bg-slate-50 rounded cursor-help">
                  <span className="font-medium text-slate-700">Maternity Leave (RA 11210)</span>
                  <Badge variant="outline">105 Days</Badge>
                </div>
                <div className="flex justify-between items-center text-xs p-2 hover:bg-slate-50 rounded cursor-help">
                  <span className="font-medium text-slate-700">Paternity Leave</span>
                  <Badge variant="outline">7 Days</Badge>
                </div>
                <div className="flex justify-between items-center text-xs p-2 hover:bg-slate-50 rounded cursor-help">
                  <span className="font-medium text-slate-700">Solo Parent Leave</span>
                  <Badge variant="outline">7 Days</Badge>
                </div>
                <div className="flex justify-between items-center text-xs p-2 hover:bg-slate-50 rounded cursor-help">
                  <span className="font-medium text-slate-700">VAWC Leave (RA 9262)</span>
                  <Badge variant="outline">10 Days</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary text-white">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Info size={20} /> Policy Insight
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs leading-relaxed opacity-80">
                Application for leave must be filed 5 days in advance for VL, or immediately upon return for SL. Medical certificates are required for SL exceeding 5 days.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
