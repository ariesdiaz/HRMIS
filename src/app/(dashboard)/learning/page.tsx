
"use client";

import React, { useState } from "react";
import { 
  GraduationCap, 
  Sparkles, 
  Search, 
  Plus, 
  BrainCircuit, 
  AlertCircle,
  CheckCircle2,
  FileText,
  Loader2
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { competencyGapAnalysis, CompetencyGapAnalysisOutput } from "@/ai/flows/competency-gap-analysis";
import { recommendTraining, TrainingRecommendationOutput } from "@/ai/flows/personalized-training-recommendation";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export default function LearningDevelopment() {
  const [activeTab, setActiveTab] = useState("catalog");
  const [employeeName, setEmployeeName] = useState("");
  const [ipcrText, setIpcrText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<CompetencyGapAnalysisOutput | null>(null);
  const { toast } = useToast();

  const handleAnalysis = async () => {
    if (!employeeName || !ipcrText) {
      toast({
        title: "Incomplete Data",
        description: "Please provide both employee name and IPCR ratings text.",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    try {
      const result = await competencyGapAnalysis({
        employeeName,
        ipcrRatings: ipcrText,
      });
      setAnalysisResult(result);
      toast({
        title: "Analysis Complete",
        description: "Competency gaps identified successfully.",
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Failed to perform AI analysis. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-primary font-headline">Learning & Development</h1>
          <p className="text-muted-foreground mt-1">CSC PRIME-HRM L&D System (Maturity Level 2-4)</p>
        </div>
        <Button className="bg-accent hover:bg-accent/90">
          <Plus className="mr-2 h-4 w-4" /> Create Training Program
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="bg-slate-100 p-1 mb-8">
          <TabsTrigger value="catalog" className="px-6">Course Catalog</TabsTrigger>
          <TabsTrigger value="ai-catalyst" className="px-6 flex items-center gap-2">
            <Sparkles size={14} className="text-accent" /> AI Gap Analysis
          </TabsTrigger>
          <TabsTrigger value="enrollments" className="px-6">Enrollment Tracker</TabsTrigger>
        </TabsList>

        <TabsContent value="catalog" className="space-y-6">
          <div className="flex gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search competencies or courses..." className="pl-9" />
            </div>
            <Button variant="outline">Filter</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="hover:shadow-md transition-shadow">
                <div className="h-32 bg-slate-100 relative overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/course${i}/400/200`} 
                    alt="Course thumbnail" 
                    className="object-cover w-full h-full opacity-80"
                  />
                  <Badge className="absolute top-2 right-2 bg-accent">Level {i % 3 + 1}</Badge>
                </div>
                <CardHeader className="p-4">
                  <CardTitle className="text-lg">Institutional Leadership {i}</CardTitle>
                  <CardDescription>Target Competency: Leadership & Strategic Thinking</CardDescription>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-muted-foreground">16 Hours (CPD Credits)</span>
                    <Button variant="outline" size="sm">Enroll</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="ai-catalyst">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <Card className="lg:col-span-2 border-accent/20">
              <CardHeader className="bg-slate-50 border-b">
                <div className="flex items-center gap-2">
                  <BrainCircuit className="text-accent" />
                  <CardTitle>AI Learning Catalyst</CardTitle>
                </div>
                <CardDescription>Analyze IPCR summaries to identify competency gaps and auto-generate training paths.</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Employee Name</label>
                  <Input 
                    placeholder="Search or enter employee name..." 
                    value={employeeName}
                    onChange={(e) => setEmployeeName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold">IPCR Ratings / Comments Summary</label>
                  <Textarea 
                    placeholder="Paste the raw text of the employee's performance review here..." 
                    className="min-h-[250px] resize-none"
                    value={ipcrText}
                    onChange={(e) => setIpcrText(e.target.value)}
                  />
                </div>
                <Button 
                  className="w-full bg-accent hover:bg-accent/90" 
                  onClick={handleAnalysis}
                  disabled={isAnalyzing}
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing Performance Data...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" /> Generate Gap Analysis
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <div className="lg:col-span-3 space-y-6">
              {!analysisResult && !isAnalyzing && (
                <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-slate-50 border-2 border-dashed rounded-xl">
                  <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                    <Sparkles className="text-accent h-10 w-10" />
                  </div>
                  <h3 className="font-bold text-lg">AI Ready</h3>
                  <p className="text-muted-foreground max-w-sm">Enter IPCR data on the left to start the GenAI-powered competency gap analysis.</p>
                </div>
              )}

              {isAnalyzing && (
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <Card key={i} className="animate-pulse">
                      <div className="h-32 bg-slate-100 rounded-lg"></div>
                    </Card>
                  ))}
                </div>
              )}

              {analysisResult && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <Card>
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="text-green-600 h-5 w-5" />
                        <CardTitle className="text-lg">Performance Summary</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm leading-relaxed text-slate-700 italic border-l-4 border-accent pl-4 py-1">
                        "{analysisResult.summary}"
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="text-amber-600 h-5 w-5" />
                        <CardTitle className="text-lg">Identified Competency Gaps</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {analysisResult.competencyGaps.map((gap, i) => (
                          <Badge key={i} variant="outline" className="border-amber-200 bg-amber-50 text-amber-700 px-3 py-1">
                            {gap}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="text-accent h-5 w-5" />
                        <CardTitle className="text-lg">Development Recommendations</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {analysisResult.developmentRecommendations.map((rec, i) => (
                          <li key={i} className="flex gap-3 text-sm items-start">
                            <div className="mt-1 h-2 w-2 rounded-full bg-accent shrink-0" />
                            <span className="text-slate-700">{rec}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-8 pt-6 border-t flex justify-end gap-3">
                        <Button variant="outline">
                          <FileText className="mr-2 h-4 w-4" /> Export IDP PDF
                        </Button>
                        <Button className="bg-primary">
                          Auto-Enroll Recommendations
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
