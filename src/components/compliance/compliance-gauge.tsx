
"use client";

import { cn } from "@/lib/utils";

interface ComplianceGaugeProps {
  score: number;
  label: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ComplianceGauge({ score, label, size = "md", className }: ComplianceGaugeProps) {
  const radius = size === "lg" ? 80 : size === "md" ? 50 : 30;
  const strokeWidth = size === "lg" ? 12 : size === "md" ? 8 : 4;
  const normalizedRadius = radius - strokeWidth * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getColor = (s: number) => {
    if (s >= 95) return "text-success";
    if (s >= 80) return "text-primary";
    if (s >= 60) return "text-warning";
    return "text-destructive";
  };

  const colorClass = getColor(score);

  return (
    <div className={cn("flex flex-col items-center justify-center text-center", className)}>
      <div className="relative inline-flex items-center justify-center">
        <svg
          height={radius * 2}
          width={radius * 2}
          className="transform -rotate-90"
        >
          <circle
            stroke="currentColor"
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference + " " + circumference}
            style={{ strokeDashoffset: 0 }}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            className="text-slate-100"
          />
          <circle
            stroke="currentColor"
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference + " " + circumference}
            style={{ strokeDashoffset }}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            className={cn("transition-all duration-1000 ease-out", colorClass)}
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className={cn(
            "font-bold font-headline leading-none",
            size === "lg" ? "text-4xl" : size === "md" ? "text-2xl" : "text-sm"
          )}>
            {score}%
          </span>
        </div>
      </div>
      <p className={cn(
        "font-bold uppercase tracking-widest mt-4",
        size === "lg" ? "text-xs" : "text-[10px]"
      )}>
        {label}
      </p>
    </div>
  );
}
