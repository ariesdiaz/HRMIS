
"use client";

import { 
  LineChart as ChartIcon, 
  Plus, 
  Search, 
  FileCheck, 
  Target, 
  AlertCircle,
  TrendingUp,
  ChevronRight,
  UserCheck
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
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const mockPerformance = [
  { id: 1, name: "Maria Clara Santos", position: "AO V", target: "85%", actual: "92%", rating: 4.8, status: "Submitted" },
  { id: 2, name: "Ricardo Dalisay", position: "PO III", target: "90%", actual: "88%", rating: 4.5, status: "Reviewed" },
  { id: 3, name: "Gabriela Silang", position: "ITO I", target: "95%", actual: "96%", rating: 4.9, status: "Approved" },
];

export default function PerformanceManagement() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-primary font-headline">Strategic Performance Management</h1>
          <p className="text-muted-foreground mt-1">SPMS aligned with CSC PRIME-HRM (OPCR/IPCR Cycles)</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">Print Reports</Button>
          <Button className="bg-accent hover:bg-accent/90">
            <Plus className="mr-2 h-4 w-4" /> Create Rating Period
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Rating Compliance</CardTitle>
            <UserCheck className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98.4%</div>
            <p className="text-xs text-muted-foreground mt-1">Submissions for Cycle 2, 2024</p>
            <Progress value={98.4} className="h-2 mt-4" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Avg. Agency Rating</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.62</div>
            <p className="text-xs text-muted-foreground mt-1">Very Satisfactory (VS)</p>
            <div className="flex gap-1 mt-4">
              {[1, 2, 3, 4, 5].map((s) => (
                <div key={s} className={`h-2 flex-1 rounded-full ${s <= 4 ? "bg-accent" : "bg-slate-200"}`} />
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Outstanding (O) Ratings</CardTitle>
            <FileCheck className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12%</div>
            <p className="text-xs text-muted-foreground mt-1">150 Personnel eligible for PBB</p>
            <div className="mt-4 flex items-center gap-2">
              <Badge variant="outline" className="text-[10px]">CSC PRIME-HRM Benchmark</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="ipcr" className="w-full">
        <TabsList className="bg-slate-100 p-1 mb-6">
          <TabsTrigger value="ipcr" className="px-6">IPCR Tracker</TabsTrigger>
          <TabsTrigger value="opcr" className="px-6">OPCR Monitor</TabsTrigger>
          <TabsTrigger value="standards" className="px-6">Rating Standards</TabsTrigger>
        </TabsList>

        <TabsContent value="ipcr">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Individual Performance Tracker</CardTitle>
                <CardDescription>Real-time monitoring of IPCR submissions and reviews.</CardDescription>
              </div>
              <div className="relative w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search employee..." className="pl-9 h-9" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockPerformance.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 border rounded-xl hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {item.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.position}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-12">
                      <div className="text-center w-24">
                        <p className="text-sm font-bold">{item.rating}</p>
                        <p className="text-[10px] text-muted-foreground uppercase">Rating Score</p>
                      </div>
                      <div className="text-center w-24">
                        <p className="text-sm font-bold">{item.actual}</p>
                        <p className="text-[10px] text-muted-foreground uppercase">Completion</p>
                      </div>
                      <Badge className={
                        item.status === "Approved" ? "bg-green-100 text-green-700" : 
                        item.status === "Reviewed" ? "bg-blue-100 text-blue-700" : 
                        "bg-amber-100 text-amber-700"
                      }>
                        {item.status}
                      </Badge>
                      <Button variant="ghost" size="icon">
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="opcr">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-l-4 border-l-accent">
              <CardHeader>
                <CardTitle className="text-lg">Office of the Regional Director</CardTitle>
                <CardDescription>Strategic Priority A: Digital Transformation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Target: HRMIS Implementation</span>
                      <span>85%</span>
                    </div>
                    <Progress value={85} className="h-1.5" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Target: PRIME-HRM Level 3 Certification</span>
                      <span>40%</span>
                    </div>
                    <Progress value={40} className="h-1.5" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-primary">
              <CardHeader>
                <CardTitle className="text-lg">Finance & Administrative Division</CardTitle>
                <CardDescription>Strategic Priority B: Operational Efficiency</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Target: Budget Utilization</span>
                      <span>92%</span>
                    </div>
                    <Progress value={92} className="h-1.5" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Target: Audit Compliance</span>
                      <span>100%</span>
                    </div>
                    <Progress value={100} className="h-1.5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
