
"use client";

import { DashboardMetrics } from '@/types/dashboard.types';
import { StatCard } from '@/components/ui-custom/stat-card';
import { 
  Users, 
  ShieldCheck, 
  Briefcase, 
  Clock, 
  AlertCircle, 
  FileText, 
  GraduationCap, 
  TrendingUp,
  UserCheck
} from 'lucide-react';

interface Props {
  metrics: DashboardMetrics;
}

export function MetricsGrid({ metrics }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Workforce Summary */}
      <StatCard 
        title="Total Workforce" 
        value={metrics.totalEmployees} 
        icon={Users} 
        variant="primary"
        description={`${metrics.activeEmployees} Active Personnel`}
        trend={{ value: "2.4%", positive: true }}
      />
      
      <StatCard 
        title="Permanent Status" 
        value={metrics.permanentCount} 
        icon={UserCheck} 
        variant="success"
        description={`${Math.round((metrics.permanentCount / metrics.totalEmployees) * 100)}% of Workforce`}
      />

      {/* Critical Alerts */}
      <StatCard 
        title="Retirement Watch" 
        value={metrics.nearRetirement} 
        icon={Clock} 
        variant="warning"
        description="Mandatory at Age 65"
      />

      <StatCard 
        title="Incomplete 201s" 
        value={metrics.incomplete201Files} 
        icon={AlertCircle} 
        variant="destructive"
        description="Records requiring audit"
      />

      {/* Operations Summary */}
      <StatCard 
        title="Non-Permanent" 
        value={metrics.cosCount + metrics.jobOrderCount} 
        icon={Briefcase} 
        description={`COS: ${metrics.cosCount} | JO: ${metrics.jobOrderCount}`}
      />

      <StatCard 
        title="On Leave Today" 
        value={metrics.onLeaveCount} 
        icon={Clock} 
        description="Approved applications"
      />

      <StatCard 
        title="Training Due" 
        value={metrics.trainingDueCount} 
        icon={GraduationCap} 
        description="Mandatory sessions pending"
      />

      <StatCard 
        title="Open Vacancies" 
        value={metrics.openVacancies} 
        icon={TrendingUp} 
        description="Positions for recruitment"
      />
    </div>
  );
}
