
"use client";

import { 
  ShieldCheck, 
  TrendingUp, 
  BarChart3, 
  Target, 
  ChevronRight,
  Info,
  Award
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
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from "recharts";

const maturityData = [
  { subject: 'RSP', A: 85, fullMark: 100 },
  { subject: 'L&D', A: 60, fullMark: 100 },
  { subject: 'SPMS', A: 78, fullMark: 100 },
  { subject: 'R&R', A: 45, fullMark: 100 },
  { subject: '201 Files', A: 95, fullMark: 100 },
  { subject: 'Ethics', A: 70, fullMark: 100 },
];

const benchmarks = [
  { name: "Recruitment (RSP)", level: 3, description: "Competency-based automated matching system in place.", color: "bg-blue-600" },
  { name: "Performance (SPMS)", level: 3, description: "Real-time tracking of IPCR/OPCR alignment with goals.", color: "bg-primary" },
  { name: "Rewards (R&R)", level: 2, description: "Systematic nominations for regional awards established.", color: "bg-amber-600" },
  { name: "Learning (L&D)", level: 2, description: "Individual Development Plans generated for 60% workforce.", color: "bg-accent" },
];

export default function MaturityAnalytics() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-primary font-headline">PRIME-HRM Analytics</h1>
          <p className="text-muted-foreground mt-1">Institutional Maturity Roadmap & CSC Compliance Tracker</p>
        </div>
        <Button variant="outline">Download CSC Evidence Folder</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Maturity Profile</CardTitle>
            <CardDescription>Competency-based HRMS performance across 6 key pillars</CardDescription>
          </CardHeader>
          <CardContent className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={maturityData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar
                  name="Agency Score"
                  dataKey="A"
                  stroke="#1E3A8A"
                  fill="#1E3A8A"
                  fillOpacity={0.6}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-primary text-white">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <Award size={24} /> Overall Level: 2.8
              </CardTitle>
              <CardDescription className="text-white/60">Approaching Maturity Level 3</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span>Progress to Level 3</span>
                  <span>72%</span>
                </div>
                <Progress value={72} className="h-2 bg-white/20" />
              </div>
              <p className="text-xs italic">
                "Agency demonstrates standardized HR systems. Focus on automation of L&D needs to reach Level 3."
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Key Indicators</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Digital 201 Integrity</span>
                <span className="font-bold text-green-600">98%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Competency Matching</span>
                <span className="font-bold text-blue-600">84%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">PBB Eligibility</span>
                <span className="font-bold text-amber-600">92%</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {benchmarks.map((item) => (
          <Card key={item.name} className="hover:border-accent/50 transition-colors">
            <CardHeader className="flex flex-row items-start justify-between">
              <div>
                <CardTitle className="text-lg">{item.name}</CardTitle>
                <div className="flex items-center gap-2 mt-2">
                  <Badge className={`${item.color}`}>Level {item.level}</Badge>
                  <span className="text-xs text-muted-foreground">CSC PRIME-HRM Standard</span>
                </div>
              </div>
              <Button variant="ghost" size="icon">
                <Info size={16} />
              </Button>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {item.description}
              </p>
              <Button variant="link" className="p-0 text-accent text-xs">
                View Evidence Records <ChevronRight size={14} className="ml-1" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
