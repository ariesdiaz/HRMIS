
"use client";

import { WorkforceAnalytics } from '@/types/dashboard.types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  Bar, 
  BarChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Cell, 
  PieChart, 
  Pie,
  Legend
} from "recharts";

interface Props {
  analytics: WorkforceAnalytics;
}

export function AnalyticsCharts({ analytics }: Props) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Gender Distribution (Pie) */}
      <Card className="border-slate-200 shadow-sm overflow-hidden">
        <CardHeader className="bg-slate-50/50 border-b py-4">
          <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-500">Gender Identity</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] p-6">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={analytics.genderDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {analytics.genderDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Employment Type Distribution (Bar) */}
      <Card className="lg:col-span-2 border-slate-200 shadow-sm overflow-hidden">
        <CardHeader className="bg-slate-50/50 border-b py-4">
          <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-500">Workforce Composition</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] p-6">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={analytics.employmentTypeDistribution}>
              <XAxis dataKey="name" fontSize={10} fontWeight="bold" />
              <YAxis fontSize={10} />
              <Tooltip cursor={{fill: '#F8FAFC'}} />
              <Bar dataKey="value" fill="#0369A1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Salary Grade Distribution (Bar) */}
      <Card className="lg:col-span-2 border-slate-200 shadow-sm overflow-hidden">
        <CardHeader className="bg-slate-50/50 border-b py-4">
          <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-500">Salary Grade Allocation</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] p-6">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={analytics.salaryGradeDistribution} layout="vertical">
              <XAxis type="number" fontSize={10} />
              <YAxis dataKey="name" type="category" fontSize={10} width={80} fontWeight="bold" />
              <Tooltip cursor={{fill: '#F8FAFC'}} />
              <Bar dataKey="value" fill="#1E3A8A" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Retirement Forecast (Line/Area Placeholder) */}
      <Card className="border-slate-200 shadow-sm overflow-hidden">
        <CardHeader className="bg-slate-50/50 border-b py-4">
          <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-500">5-Year Retirement Forecast</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] p-6">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={analytics.retirementForecast}>
              <XAxis dataKey="name" fontSize={10} fontWeight="bold" />
              <YAxis fontSize={10} />
              <Tooltip />
              <Bar dataKey="value" fill="#F97316" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
