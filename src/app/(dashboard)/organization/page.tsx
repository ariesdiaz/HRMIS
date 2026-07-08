
"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/ui-custom/page-header";
import { OrganizationService } from "@/services/organization.service";
import { OrganizationProfile, WorkforceStats } from "@/types/organization.types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { StatCard } from "@/components/ui-custom/stat-card";
import { 
  Building2, 
  Users2, 
  ShieldCheck, 
  MapPin, 
  Globe, 
  Target, 
  Briefcase,
  LayoutGrid,
  ChevronRight,
  TrendingDown,
  Clock,
  ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";

export default function OrganizationPage() {
  const [profile, setProfile] = useState<OrganizationProfile | null>(null);
  const [stats, setStats] = useState<WorkforceStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [p, s] = await Promise.all([
          OrganizationService.getProfile(),
          OrganizationService.getStats()
        ]);
        setProfile(p);
        setStats(s);
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-10 w-64" />
        <div className="grid grid-cols-4 gap-6">
           <Skeleton className="h-32 rounded-xl" />
           <Skeleton className="h-32 rounded-xl" />
           <Skeleton className="h-32 rounded-xl" />
           <Skeleton className="h-32 rounded-xl" />
        </div>
        <Skeleton className="h-96 rounded-xl" />
      </div>
    );
  }

  if (!profile || !stats) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <PageHeader 
        title="Organization Command" 
        subtitle="Institutional structure, plantilla management, and workforce distribution."
        actions={
          <Button variant="outline" className="h-10 border-primary/20 text-primary">
            <Globe size={16} className="mr-2" /> View Public Profile
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Institutional Offices" 
          value={stats.totalOffices} 
          icon={Building2} 
          variant="primary" 
          description="Operational Administrative Units"
        />
        <StatCard 
          title="Plantilla Items" 
          value={stats.totalPositions} 
          icon={Briefcase} 
          variant="success" 
          description="Official Budgeted Positions"
        />
        <StatCard 
          title="Filled Positions" 
          value={stats.filledPositions} 
          icon={Users2} 
          variant="primary" 
          description={`${Math.round((stats.filledPositions / stats.totalPositions) * 100)}% Occupancy Rate`}
        />
        <StatCard 
          title="Vacancy Alert" 
          value={stats.vacantPositions} 
          icon={TrendingDown} 
          variant="warning" 
          description="Items awaiting recruitment"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-slate-200/60 shadow-lg overflow-hidden transition-all hover:shadow-xl">
          <div className="h-2 bg-primary w-full" />
          <CardHeader className="bg-slate-50/50 border-b p-8">
            <div className="flex items-center gap-6">
              <div className="h-16 w-16 bg-white rounded-2xl border shadow-sm flex items-center justify-center text-primary font-bold text-2xl">
                {profile.code}
              </div>
              <div>
                <CardTitle className="text-2xl font-bold tracking-tight">{profile.name}</CardTitle>
                <div className="flex items-center gap-2 mt-1">
                   <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 text-[10px] font-bold uppercase tracking-widest">{profile.department}</Badge>
                   <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Registry ID: DILG-PH-01</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8 space-y-12 bg-white">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-primary">
                    <Target size={20} className="text-accent" />
                    <h3 className="font-bold text-xs uppercase tracking-[0.2em]">Institutional Vision</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium italic border-l-4 border-slate-100 pl-4 py-2">
                    "{profile.vision}"
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-primary">
                    <ShieldCheck size={20} className="text-accent" />
                    <h3 className="font-bold text-xs uppercase tracking-[0.2em]">Institutional Mission</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">
                    {profile.mission}
                  </p>
                </div>
             </div>

             <div className="pt-8 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex items-start gap-3">
                   <div className="bg-slate-50 p-2 rounded-lg text-slate-400">
                      <MapPin size={18} />
                   </div>
                   <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Headquarters</p>
                      <p className="text-xs font-semibold text-slate-700 mt-1 leading-snug">{profile.address}</p>
                   </div>
                </div>
                <div className="flex items-start gap-3">
                   <div className="bg-slate-50 p-2 rounded-lg text-slate-400">
                      <Users2 size={18} />
                   </div>
                   <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Core Values</p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                         {profile.coreValues.map(v => (
                           <Badge key={v} variant="secondary" className="text-[9px] font-bold py-0 h-5 bg-white border border-slate-100">
                             {v}
                           </Badge>
                         ))}
                      </div>
                   </div>
                </div>
                <div className="flex items-end justify-end">
                   <Button variant="link" className="text-xs font-bold text-primary hover:gap-2 transition-all">
                      Edit Organization Profile <ChevronRight size={14} className="ml-1" />
                   </Button>
                </div>
             </div>
          </CardContent>
        </Card>

        <div className="space-y-8">
           <Card className="border-slate-200/60 shadow-sm overflow-hidden h-fit transition-all hover:shadow-md">
              <CardHeader className="bg-slate-50/50 border-b py-4">
                 <div className="flex items-center gap-2">
                    <LayoutGrid size={18} className="text-primary" />
                    <CardTitle className="text-sm font-bold uppercase tracking-widest">Module Navigator</CardTitle>
                 </div>
              </CardHeader>
              <CardContent className="p-0">
                 <div className="divide-y divide-slate-50">
                    {[
                      { label: 'Office Management', link: '/organization/offices', count: stats.totalOffices },
                      { label: 'Plantilla Tracking', link: '/organization/plantilla', count: stats.totalPositions },
                      { label: 'Organizational Chart', link: '/organization/org-chart', count: null },
                      { label: 'Reporting Lines', link: '/organization/reporting', count: null },
                      { label: 'Vacancy Forecast', link: '/organization/vacancies', count: stats.vacantPositions },
                    ].map(item => (
                      <Link key={item.label} href={item.link}>
                        <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50/80 transition-colors text-left group">
                           <span className="text-xs font-bold text-slate-600 group-hover:text-primary transition-colors">{item.label}</span>
                           <div className="flex items-center gap-2">
                              {item.count !== null && (
                                <Badge variant="secondary" className="text-[10px] h-5 bg-white border border-slate-100 font-bold px-2">
                                  {item.count}
                                </Badge>
                              )}
                              <ChevronRight size={14} className="text-slate-300 group-hover:text-primary transition-colors" />
                           </div>
                        </button>
                      </Link>
                    ))}
                 </div>
              </CardContent>
           </Card>

           <Card className="bg-primary text-white shadow-lg shadow-primary/20">
              <CardHeader className="pb-2">
                 <div className="flex items-center gap-2">
                    <Clock size={18} className="text-accent-foreground opacity-60" />
                    <CardTitle className="text-sm font-bold uppercase tracking-widest">Retirement Watch</CardTitle>
                 </div>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="space-y-1">
                    <div className="flex justify-between items-end">
                       <span className="text-3xl font-bold font-headline">{stats.upcomingRetirements}</span>
                       <span className="text-[10px] font-bold uppercase opacity-60 mb-1">Personnel (12 Months)</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-accent w-1/4" />
                    </div>
                 </div>
                 <p className="text-[11px] font-medium leading-relaxed opacity-80">
                    Prepare succession plans for critical key positions identified for mandatory retirement this fiscal year.
                 </p>
                 <Button size="sm" variant="outline" className="w-full h-8 bg-transparent border-white/20 text-white text-[10px] font-bold hover:bg-white/10">
                    Generate Vacancy Forecast
                 </Button>
              </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
