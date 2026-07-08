
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  trend?: {
    value: string;
    positive: boolean;
  };
  variant?: "default" | "primary" | "success" | "warning" | "destructive";
  className?: string;
}

/**
 * Reusable Statistic Card for dashboard KPIs.
 */
export function StatCard({ title, value, icon: Icon, description, trend, variant = "default", className }: StatCardProps) {
  const variantStyles = {
    default: "border-slate-200",
    primary: "border-l-primary",
    success: "border-l-success",
    warning: "border-l-warning",
    destructive: "border-l-destructive",
  };

  return (
    <Card className={cn("overflow-hidden border-l-4 transition-all hover:shadow-md", variantStyles[variant], className)}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
              {title}
            </p>
            <h3 className="text-3xl font-bold text-slate-900 font-headline">
              {value}
            </h3>
          </div>
          <div className={cn(
            "p-3 rounded-xl bg-slate-50 text-slate-400",
            variant !== "default" && "bg-slate-100/50"
          )}>
            <Icon size={20} />
          </div>
        </div>
        
        {(description || trend) && (
          <div className="mt-4 flex items-center gap-2">
            {trend && (
              <span className={cn(
                "text-[10px] font-bold flex items-center px-1.5 py-0.5 rounded",
                trend.positive ? "text-success bg-success/10" : "text-destructive bg-destructive/10"
              )}>
                {trend.positive ? <TrendingUp size={10} className="mr-1" /> : <TrendingDown size={10} className="mr-1" />}
                {trend.value}
              </span>
            )}
            {description && <p className="text-[10px] text-slate-500 font-medium uppercase truncate">{description}</p>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
