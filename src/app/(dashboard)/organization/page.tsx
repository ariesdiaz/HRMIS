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
  TrendingDown
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function OrganizationPage() {
  const [profile, setProfile] = useState<OrganizationProfile | null>(null);
  const [stats, setStats] = useState<WorkforceStats | null>(null);

  useEffect(() => {
    const load = async () => {
      const [p, s] = await Promise.all([
        OrganizationService.getProfile(),
        OrganizationService.getStats()
      ]);
      setProfile(p);
      setStats(s);
    };
    load();
  }, []);

  if (!profile || !stats) return null;

  return (
    <div className="space-y-8">
      <PageHeader 
        title="Organization Command" 
        subtitle="Institutional structure, plantilla management, and workforce distribution."
        actions={
          <Button variant="outline" className="h-10 border-primary/20 text-primary">
            <Globe size={16} className="mr-2" /> Public Profile
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Institutional Offices" value={stats.totalOffices} icon={Building2} variant="primary" />
        <StatCard title="Plantilla Items" value={stats.totalPositions} icon={Briefcase} variant="success" />
        <StatCard title="Filled Positions" value={stats.filledPositions} icon={Users2} variant="primary" />
        <StatCard title="Vacancy Rate" value={`${stats.vacancyRate}%`} icon={TrendingDown} variant="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-slate-200/60 shadow-lg overflow-hidden">
          <div className="h-2 bg-primary w-full" />
          <CardHeader className="bg-slate-50/50 border-b">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-white rounded-xl border shadow-sm flex items-center justify-center text-primary font-bold text-xl">
                {profile.code}
              </div>
              <div>
                <CardTitle className="text-xl font-bold">{profile.name}</CardTitle>
                <CardDescription className="font-medium text-slate-500">{profile.department}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8 space-y-10">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-primary">
                    <Target size={18} />
                    <h3 className="font-bold text-sm uppercase tracking-widest">Our Vision</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium italic">"{profile.vision}"</p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-primary">
                    <ShieldCheck size={18} />
                    <h3 className="font-bold text-sm uppercase tracking-widest">Our Mission</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">{profile.mission}</p>
                </div>
             </div>

             <div className="pt-8 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                   <MapPin size={16} className="text-slate-400 mt-1" />
                   <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Headquarters</p>
                      <p className="text-xs font-semibold text-slate-700 mt-0.5">{profile.address}</p>
                   </div>
                </div>
                <div className="flex items-start gap-3">
                   <Users2 size={16} className="text-slate-400 mt-1" />
                   <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Core Values</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                         {profile.coreValues.map(v => <Badge key={v} variant="outline" className="text-[8px] font-bold py-0">{v}</Badge>)}
                      </div>
                   </div>
                </div>
                <div className="flex items-end justify-end">
                   <Button variant="link" className="text-xs font-bold text-primary">Edit Organization Profile <ChevronRight size={14} /></Button>
                </div>
             </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200/60 shadow-sm overflow-hidden h-fit">
           <CardHeader className="bg-slate-50/50 border-b">
              <div className="flex items-center gap-2">
                 <LayoutGrid size={16} className="text-primary" />
                 <CardTitle className="text-sm font-bold uppercase tracking-widest">Quick Navigation</CardTitle>
              </div>
           </CardHeader>
           <CardContent className="p-0">
              <div className="divide-y divide-slate-50">
                 {[
                   { label: 'Office Management', link: '/organization/offices', count: stats.totalOffices },
                   { label: 'Plantilla Tracking', link: '/organization/plantilla', count: stats.totalPositions },
                   { label: 'Hierarchy Visualization', link: '/organization/org-chart', count: null },
                   { label: 'Vacancy Forecast', link: '/organization/vacancies', count: stats.vacantPositions },
                 ].map(item => (
                   <button key={item.label} className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors text-left group">
                      <span className="text-xs font-bold text-slate-600 group-hover:text-primary transition-colors">{item.label}</span>
                      <div className="flex items-center gap-2">
                         {item.count !== null && <Badge variant="secondary" className="text-[10px] h-5 bg-white border">{item.count}</Badge>}
                         <ChevronRight size={14} className="text-slate-300" />
                      </div>
                   </button>
                 ))}
              </div>
           </CardContent>
        </Card>
      </div>
    </div>
  );
}
