
"use client";

import { 
  Briefcase, 
  Search, 
  Filter, 
  Plus, 
  ChevronRight, 
  FileCheck, 
  Users, 
  Clock,
  ArrowUpRight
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
import { Input } from "@/components/ui/input";

const jobPostings = [
  { id: 1, title: "LGOO II", plantillas: 4, applicants: 124, status: "Active", maturity: "CSC Level 3" },
  { id: 2, title: "Administrative Assistant III", plantillas: 1, applicants: 89, status: "Closed", maturity: "CSC Level 2" },
  { id: 3, title: "IT Officer I", plantillas: 1, applicants: 42, status: "Active", maturity: "CSC Level 3" },
];

export default function RecruitmentModule() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-primary font-headline">Recruitment, Selection & Placement</h1>
          <p className="text-muted-foreground mt-1">Competency-based RSP system (PRIME-HRM Level 2-4)</p>
        </div>
        <Button className="bg-accent hover:bg-accent/90">
          <Plus className="mr-2 h-4 w-4" /> Create Vacancy Posting
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-slate-50 border-none shadow-none">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Active Vacancies</p>
                <p className="text-3xl font-bold mt-1">12</p>
              </div>
              <Briefcase className="text-accent h-5 w-5" />
            </div>
            <div className="mt-4 text-[10px] text-green-600 font-semibold bg-green-50 px-2 py-1 rounded inline-block">
              +2 this week
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-none shadow-none">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Total Applicants</p>
                <p className="text-3xl font-bold mt-1">456</p>
              </div>
              <Users className="text-accent h-5 w-5" />
            </div>
            <div className="mt-4 text-[10px] text-muted-foreground">
              Average 38 per vacancy
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-none shadow-none">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Shortlisted</p>
                <p className="text-3xl font-bold mt-1">84</p>
              </div>
              <FileCheck className="text-accent h-5 w-5" />
            </div>
            <div className="mt-4 text-[10px] text-accent font-semibold">
              Competency Scored
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-none shadow-none">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Avg. Time to Hire</p>
                <p className="text-3xl font-bold mt-1">42d</p>
              </div>
              <Clock className="text-accent h-5 w-5" />
            </div>
            <div className="mt-4 text-[10px] text-muted-foreground">
              Goal: 30 days
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search job titles or plantilla codes..." className="pl-9" />
            </div>
            <Button variant="outline"><Filter size={16} className="mr-2" /> Filters</Button>
          </div>

          <div className="space-y-4">
            {jobPostings.map((job) => (
              <Card key={job.id} className="hover:border-accent/50 cursor-pointer transition-colors overflow-hidden">
                <div className="p-5 flex items-center justify-between">
                  <div className="flex gap-4 items-center">
                    <div className="h-12 w-12 rounded-lg bg-slate-100 flex items-center justify-center text-primary">
                      <Briefcase size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{job.title}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <Badge variant="outline" className="text-[10px] uppercase">{job.maturity}</Badge>
                        <span className="text-xs text-muted-foreground">{job.plantillas} Vacant Positions</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="text-center">
                      <p className="text-xl font-bold">{job.applicants}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Applicants</p>
                    </div>
                    <Badge className={job.status === "Active" ? "bg-green-100 text-green-700 hover:bg-green-200" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}>
                      {job.status}
                    </Badge>
                    <ChevronRight className="text-muted-foreground" />
                  </div>
                </div>
                <div className="px-5 py-2 bg-slate-50 border-t flex justify-between items-center text-[10px]">
                  <span className="text-muted-foreground">Posted: Sept 12, 2024</span>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-primary">Screening Stage</span>
                    <Progress value={45} className="w-20 h-1.5" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Upcoming HRMPSB Meetings</CardTitle>
              <CardDescription>Human Resource Merit Selection & Promotion Board</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
                <p className="text-xs font-bold">LGOO VI Interview Panel</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-[10px] text-muted-foreground">Today, 2:00 PM</span>
                  <Badge variant="outline" className="text-[9px]">Conf Room A</Badge>
                </div>
              </div>
              <div className="p-3 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
                <p className="text-xs font-bold">Administrative V Deliberation</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-[10px] text-muted-foreground">Tomorrow, 9:00 AM</span>
                  <Badge variant="outline" className="text-[9px]">Virtual</Badge>
                </div>
              </div>
              <Button variant="link" className="w-full text-xs text-accent">View PSB Calendar</Button>
            </CardContent>
          </Card>

          <Card className="bg-primary text-white border-none shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <ArrowUpRight size={20} /> Recruitment Maturity
              </CardTitle>
              <CardDescription className="text-white/60">PRIME-HRM Benchmark Analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span>Competency Scoring</span>
                    <span>92%</span>
                  </div>
                  <Progress value={92} className="h-1 bg-white/20" />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span>Background Check Automation</span>
                    <span>45%</span>
                  </div>
                  <Progress value={45} className="h-1 bg-white/20" />
                </div>
                <div className="pt-4">
                  <p className="text-xs leading-relaxed text-white/80">
                    Your current RSP maturity level is 3. To reach level 4, automate onboarding workflows.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
