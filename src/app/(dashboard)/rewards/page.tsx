
"use client";

import { 
  Trophy, 
  Plus, 
  Search, 
  Award, 
  Medal, 
  Star,
  ChevronRight,
  Users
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

const activeAwards = [
  { id: 1, title: "Service Milestone Award", candidates: 45, deadline: "Nov 30, 2024", type: "Institutional" },
  { id: 2, title: "Outstanding Employee of the Year", candidates: 12, deadline: "Dec 15, 2024", type: "Regional" },
  { id: 3, title: "Special Commendation", candidates: 5, deadline: "Immediate", type: "Unit" },
];

export default function RewardsRecognition() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-primary font-headline">Rewards & Recognition</h1>
          <p className="text-muted-foreground mt-1">PRAISE Committee system aligned with CSC PRIME-HRM Level 2-4</p>
        </div>
        <Button className="bg-accent hover:bg-accent/90">
          <Plus className="mr-2 h-4 w-4" /> New Nomination
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-slate-50 border-none">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div className="p-3 rounded-xl bg-amber-100 text-amber-700">
                <Trophy size={24} />
              </div>
              <Badge className="bg-amber-100 text-amber-700">Level 3 Maturity</Badge>
            </div>
            <div className="mt-4">
              <h3 className="font-bold">Systematic Rewards</h3>
              <p className="text-xs text-muted-foreground mt-1">95% personnel covered by the PRAISE system.</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-none">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div className="p-3 rounded-xl bg-blue-100 text-blue-700">
                <Medal size={24} />
              </div>
              <Badge className="bg-blue-100 text-blue-700">Active Cycle</Badge>
            </div>
            <div className="mt-4">
              <h3 className="font-bold">Annual Incentives</h3>
              <p className="text-xs text-muted-foreground mt-1">PBB 2024 Eligibility assessments underway.</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-none">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div className="p-3 rounded-xl bg-purple-100 text-purple-700">
                <Star size={24} />
              </div>
              <Badge className="bg-purple-100 text-purple-700">Maturity Focus</Badge>
            </div>
            <div className="mt-4">
              <h3 className="font-bold">External Recognition</h3>
              <p className="text-xs text-muted-foreground mt-1">5 personnel nominated for Dangal ng Bayan.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search awards or nominees..." className="pl-9" />
            </div>
          </div>

          <div className="space-y-4">
            {activeAwards.map((award) => (
              <Card key={award.id} className="hover:border-accent transition-all cursor-pointer">
                <CardContent className="p-5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg bg-slate-100 flex items-center justify-center text-amber-600">
                      <Award size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold">{award.title}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <Badge variant="outline" className="text-[10px]">{award.type}</Badge>
                        <span className="text-xs text-muted-foreground">Deadline: {award.deadline}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-lg font-bold">{award.candidates}</p>
                      <p className="text-[10px] text-muted-foreground uppercase">Nominees</p>
                    </div>
                    <Button variant="ghost" size="icon">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">PRAISE Committee</CardTitle>
              <CardDescription>Composition & Meetings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <Users size={16} className="text-primary" />
                <span className="text-xs font-semibold">Next Deliberation: Oct 25</span>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-muted-foreground uppercase">Members</p>
                <ul className="text-xs space-y-1">
                  <li>• Regional Director (Chair)</li>
                  <li>• Asst. Regional Director</li>
                  <li>• FAD Chief</li>
                  <li>• Employee Assoc. Rep</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
