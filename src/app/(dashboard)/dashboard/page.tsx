
"use client";

import { KPICard } from "@/components/dashboard/kpi-card";
import { 
  Users, 
  FileCheck, 
  TrendingUp, 
  Calendar, 
  ShieldCheck, 
  Award, 
  Clock,
  ArrowRight,
  GraduationCap
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from "recharts";

const maturityData = [
  { name: "RSP", level: 3, score: 85, color: "#1E3A8A" },
  { name: "L&D", level: 2, score: 60, color: "#0369A1" },
  { name: "SPMS", level: 3, score: 78, color: "#3B82F6" },
  { name: "R&R", level: 2, score: 45, color: "#93C5FD" },
];

const upcomingTrainings = [
  { id: 1, title: "Ethics in Public Service", date: "Oct 15, 2024", attendees: 24, status: "Confirmed" },
  { id: 2, title: "Leadership & Management", date: "Oct 22, 2024", attendees: 12, status: "Open" },
  { id: 3, title: "CSC PRIME-HRM Orientation", date: "Nov 05, 2024", attendees: 45, status: "Planned" },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-primary font-headline">Institutional Overview</h1>
        <p className="text-muted-foreground mt-1">Welcome back, Administrator. System status: Operational.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          title="Total Workforce" 
          value="1,248" 
          icon={Users} 
          description="Active Plantilla Personnel"
          trend={{ value: "2.4%", positive: true }}
          className="border-l-primary"
        />
        <KPICard 
          title="Avg. Performance" 
          value="4.6" 
          icon={FileCheck} 
          description="Scale of 1-5 (Very Satisfactory)"
          trend={{ value: "0.2", positive: true }}
          className="border-l-accent"
        />
        <KPICard 
          title="Vacancies" 
          value="34" 
          icon={TrendingUp} 
          description="Current Open Positions"
          className="border-l-blue-400"
        />
        <KPICard 
          title="Leave Requests" 
          value="12" 
          icon={Clock} 
          description="Pending Approval"
          className="border-l-blue-300"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>PRIME-HRM Maturity Levels</CardTitle>
              <CardDescription>Performance across four core systems (CSC Standards)</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              Full Report <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={maturityData}>
                  <XAxis dataKey="name" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-white p-3 border rounded-lg shadow-xl">
                            <p className="font-bold text-primary">{data.name}</p>
                            <p className="text-sm">Maturity Level: {data.level}</p>
                            <p className="text-sm">CSC Score: {data.score}%</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                    {maturityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-4 gap-4 mt-8">
              {maturityData.map((sys) => (
                <div key={sys.name} className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold">{sys.name}</span>
                    <span className="text-muted-foreground">Lvl {sys.level}</span>
                  </div>
                  <Progress value={sys.score} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Compliance Audit</CardTitle>
              <CardDescription>Latest system integrity checks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <div className="bg-green-100 p-2 rounded-full text-green-700">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold">201 Encryption Intact</p>
                  <p className="text-[10px] text-muted-foreground">Verified 2 minutes ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <div className="bg-blue-100 p-2 rounded-full text-blue-700">
                  <Clock size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold">Security Rules Sync</p>
                  <p className="text-[10px] text-muted-foreground">Automated check passed</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg">Upcoming L&D</CardTitle>
              <GraduationCap className="h-5 w-5 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingTrainings.map((training) => (
                  <div key={training.id} className="flex justify-between items-start border-b pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="text-sm font-semibold">{training.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Calendar size={12} className="text-muted-foreground" />
                        <span className="text-[10px] text-muted-foreground">{training.date}</span>
                      </div>
                    </div>
                    <Badge variant={training.status === "Confirmed" ? "default" : "secondary"} className="text-[9px] h-5">
                      {training.status}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button variant="link" className="w-full mt-4 text-xs h-8 text-accent">
                View All Trainings
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
